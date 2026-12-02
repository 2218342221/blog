"""
DeltaNet 与 KDA (Kimi Delta Attention) 的清晰实现与数值等价验证
==============================================================
包含:
  1. Linear Attention (基线)
  2. DeltaNet: Recurrent (递推推理) & Chunkwise WY Parallel (分块并行训练/Prefill)
  3. Gated DeltaNet (GDN): 标量遗忘门过渡版本
  4. KDA (Kimi Delta Attention): Recurrent & Chunkwise WY Parallel (逐通道对角遗忘门)
  5. 数值等价性验证 (Recurrent == Chunkwise)
  6. 两个直观实验:
     - 实验 A: 同 Key 多次覆写 (Associative Recall Overwrite)
     - 实验 B: 多时间尺度通道分离 (Fast local vs Slow global memory)
"""

import numpy as np


# ==============================================================================
# 1. 基线: 标准 Linear Attention
# ==============================================================================
def linear_attention_recurrent(q: np.ndarray, k: np.ndarray, v: np.ndarray):
    """
    S_t = S_{t-1} + k_t @ v_t^T
    o_t = q_t^T @ S_t
    q, k: (T, dk), v: (T, dv)
    """
    T, dk = k.shape
    dv = v.shape[1]
    S = np.zeros((dk, dv), dtype=np.float64)
    out = np.zeros((T, dv), dtype=np.float64)
    for t in range(T):
        S = S + np.outer(k[t], v[t])
        out[t] = q[t] @ S
    return out, S


# ==============================================================================
# 2. DeltaNet: 递推实现 (Inference / Decoding: O(1) 每步)
# ==============================================================================
def deltanet_recurrent(
    q: np.ndarray,
    k: np.ndarray,
    v: np.ndarray,
    beta: np.ndarray,
):
    """
    Delta Rule (误差修正写):
      v_hat = k_t^T @ S_{t-1}                 # 先从记忆里读出旧预测
      err   = v_t - v_hat                     # 计算预测误差 (Delta)
      S_t   = S_{t-1} + beta_t * k_t @ err^T  # 只沿 k_t 方向修正
            = (I - beta_t k_t k_t^T) S_{t-1} + beta_t k_t v_t^T
      o_t   = q_t^T @ S_t

    q, k: (T, dk), v: (T, dv), beta: (T,)
    """
    T, dk = k.shape
    dv = v.shape[1]
    S = np.zeros((dk, dv), dtype=np.float64)
    out = np.zeros((T, dv), dtype=np.float64)
    for t in range(T):
        v_hat = k[t] @ S                      # (dv,)
        err = v[t] - v_hat                    # (dv,)
        S = S + beta[t] * np.outer(k[t], err) # (dk, dv)
        out[t] = q[t] @ S
    return out, S


# ==============================================================================
# 3. Gated DeltaNet (GDN): 标量遗忘门过渡版
# ==============================================================================
def gated_deltanet_recurrent(
    q: np.ndarray,
    k: np.ndarray,
    v: np.ndarray,
    beta: np.ndarray,
    alpha_scalar: np.ndarray,
):
    """
    标量遗忘门 alpha_t in (0, 1):
      S_tilde = alpha_t * S_{t-1}
      S_t     = (I - beta_t k_t k_t^T) S_tilde + beta_t k_t v_t^T
    alpha_scalar: (T,)
    """
    T, dk = k.shape
    dv = v.shape[1]
    S = np.zeros((dk, dv), dtype=np.float64)
    out = np.zeros((T, dv), dtype=np.float64)
    for t in range(T):
        S_tilde = alpha_scalar[t] * S
        v_hat = k[t] @ S_tilde
        S = S_tilde + beta[t] * np.outer(k[t], v[t] - v_hat)
        out[t] = q[t] @ S
    return out, S


# ==============================================================================
# 4. KDA (Kimi Delta Attention): 递推实现 (逐通道对角遗忘门)
# ==============================================================================
def kda_recurrent(
    q: np.ndarray,
    k: np.ndarray,
    v: np.ndarray,
    beta: np.ndarray,
    alpha: np.ndarray,
):
    """
    KDA (Kimi Delta Attention):
      S_tilde = Diag(alpha_t) @ S_{t-1}             # 每个 key 通道独立衰减!
      v_hat   = k_t^T @ S_tilde                     # 从衰减后的状态读取旧值
      S_t     = S_tilde + beta_t * k_t @ (v_t - v_hat)^T
              = (I - beta_t k_t k_t^T) Diag(alpha_t) S_{t-1} + beta_t k_t v_t^T
      o_t     = q_t^T @ S_t

    q, k: (T, dk), v: (T, dv), beta: (T,), alpha: (T, dk) in (0, 1]
    注: 当 alpha 全为 1 时，严格退化为 DeltaNet；当 alpha 各通道相同时，退化为 GDN。
    """
    T, dk = k.shape
    dv = v.shape[1]
    S = np.zeros((dk, dv), dtype=np.float64)
    out = np.zeros((T, dv), dtype=np.float64)
    for t in range(T):
        # 1) 细粒度逐通道衰减: alpha[t] (dk,) 按行广播乘到 S (dk, dv)
        S_tilde = alpha[t, :, None] * S
        # 2) Delta Rule 误差修正覆写
        v_hat = k[t] @ S_tilde
        S = S_tilde + beta[t] * np.outer(k[t], v[t] - v_hat)
        # 3) 查询输出
        out[t] = q[t] @ S
    return out, S


# ==============================================================================
# 5. 统一 Chunkwise WY/UT 并行算法 (同时覆盖 KDA 与 DeltaNet)
# ==============================================================================
def kda_chunkwise_parallel(
    q: np.ndarray,
    k: np.ndarray,
    v: np.ndarray,
    beta: np.ndarray,
    alpha: np.ndarray | None = None,
    chunk_size: int = 32,
):
    """
    Chunkwise WY / UT 并行实现 (GPU Tensor Core 友好的训练/Prefill 算法)
    当 alpha=None 时，等价于 log_alpha=0，即精确的 Chunkwise DeltaNet!

    核心思想:
      把序列按长度 C 切成 N = T / C 个 chunk。
      在每个 chunk 内部，令有效写入向量 h_r = beta_r (v_r - (Diag(alpha_r) S_{r-1})^T k_r)，
      通过严格下三角系统 (I + M) H = diag(beta) V - diag(beta)(Gamma * K) S_{[0]}
      得到 WY 分解:
          H = U - W @ S_{[0]}
      其中 T = (I + M)^{-1}, U = T (beta * V), W = T (beta * Gamma * K)
      全部只依赖 chunk 内部，所有 chunk 可以 100% 并行计算！
    """
    T_len, dk = k.shape
    dv = v.shape[1]
    assert T_len % chunk_size == 0, "为演示清晰，请使 T 为 chunk_size 的整数倍"
    if alpha is None:
        log_alpha = np.zeros((T_len, dk), dtype=np.float64)
    else:
        log_alpha = np.log(alpha)

    C = chunk_size
    num_chunks = T_len // C

    # 重排为 (num_chunks, C, ...)
    Q = q.reshape(num_chunks, C, dk)
    K = k.reshape(num_chunks, C, dk)
    V = v.reshape(num_chunks, C, dv)
    B = beta.reshape(num_chunks, C)
    G_raw = log_alpha.reshape(num_chunks, C, dk)

    # ------------------------------------------------------------------
    # Stage 1 [全 Chunk 并行]: 局部累积衰减 + UT(WY) 因子 (T, U, W)
    # ------------------------------------------------------------------
    # 每个 chunk 内局部累积对数衰减 g_r = sum_{j=0}^r log(alpha_j) <= 0
    g = np.cumsum(G_raw, axis=1)                # (N, C, dk)
    gamma = np.exp(g)                           # (N, C, dk), gamma_r = prod_{j<=r} alpha_j

    strict_lower = np.tril(np.ones((C, C), dtype=bool), k=-1)
    causal_lower = np.tril(np.ones((C, C), dtype=bool), k=0)

    U_all = np.zeros((num_chunks, C, dv), dtype=np.float64)
    W_all = np.zeros((num_chunks, C, dk), dtype=np.float64)
    A_intra_all = np.zeros((num_chunks, C, C), dtype=np.float64)

    for c in range(num_chunks):
        # 差值 g[r, d] - g[j, d] <= 0 (对于 j <= r)，数值绝对稳定无溢出！
        # diff_g shape: (C, C, dk)
        diff_g = g[c, :, None, :] - g[c, None, :, :]

        # M_{r, j} = beta_r * sum_d k_{r, d} * exp(g_{r, d} - g_{j, d}) * k_{j, d},  for j < r
        decay_strict = np.where(strict_lower[:, :, None], np.exp(np.minimum(diff_g, 0.0)), 0.0)
        M = B[c, :, None] * np.einsum("rd,rjd,jd->rj", K[c], decay_strict, K[c])

        # 解小规模 C x C 下三角方程 T = (I + M)^{-1}
        T_mat = np.linalg.solve(np.eye(C) + M, np.eye(C))  # (C, C)

        # WY 因子: U = T @ (beta * V),  W = T @ (beta * gamma * K)
        U_all[c] = T_mat @ (B[c, :, None] * V[c])
        W_all[c] = T_mat @ (B[c, :, None] * gamma[c] * K[c])

        # 顺便预先算出 Stage 3 的 chunk 内因果注意力矩阵:
        # (A_intra)_{r, j} = sum_d q_{r, d} * exp(g_{r, d} - g_{j, d}) * k_{j, d},  for j <= r
        decay_causal = np.where(causal_lower[:, :, None], np.exp(np.minimum(diff_g, 0.0)), 0.0)
        A_intra_all[c] = np.einsum("rd,rjd,jd->rj", Q[c], decay_causal, K[c])

    # ------------------------------------------------------------------
    # Stage 2 [Chunk 间递推，仅 N = T/C 步]: 用 GEMM 跨块传递隐藏状态 S
    # ------------------------------------------------------------------
    S = np.zeros((dk, dv), dtype=np.float64)
    S_history = np.zeros((num_chunks, dk, dv), dtype=np.float64)
    H_all = np.zeros((num_chunks, C, dv), dtype=np.float64)

    for c in range(num_chunks):
        S_history[c] = S
        # 1) 结合跨块初始状态，算出本块实际有效写入 H_c (纯 GEMM)
        H_c = U_all[c] - W_all[c] @ S                     # (C, dv)
        H_all[c] = H_c

        # 2) 将状态从 chunk 开头一次性推进到 chunk 结尾 (纯 GEMM)
        # gamma_{C/j} = exp(g[C-1] - g[j]) in (0, 1]
        gamma_to_end = np.exp(g[c, -1:, :] - g[c])        # (C, dk)
        S = gamma[c, -1, :, None] * S + (gamma_to_end * K[c]).T @ H_c

    # ------------------------------------------------------------------
    # Stage 3 [全 Chunk 并行]: 合并 Inter-chunk 与 Intra-chunk 输出
    # ------------------------------------------------------------------
    O = np.zeros((num_chunks, C, dv), dtype=np.float64)
    for c in range(num_chunks):
        O_inter = (gamma[c] * Q[c]) @ S_history[c]        # 跨块记忆读取
        O_intra = A_intra_all[c] @ H_all[c]               # 块内因果注意力
        O[c] = O_inter + O_intra

    return O.reshape(T_len, dv), S


def deltanet_chunkwise_parallel(
    q: np.ndarray,
    k: np.ndarray,
    v: np.ndarray,
    beta: np.ndarray,
    chunk_size: int = 32,
):
    """DeltaNet 就是 alpha = 1 的 KDA 特例。"""
    return kda_chunkwise_parallel(q, k, v, beta, alpha=None, chunk_size=chunk_size)


# ==============================================================================
# 6. 验证与定量实验
# ==============================================================================
def verify_equivalence():
    rng = np.random.default_rng(42)
    T, dk, dv, C = 128, 16, 24, 32

    q = rng.normal(size=(T, dk))
    k = rng.normal(size=(T, dk))
    k = k / (np.linalg.norm(k, axis=-1, keepdims=True) + 1e-8)  # L2 归一化 key
    v = rng.normal(size=(T, dv))
    beta = 1.0 / (1.0 + np.exp(-rng.normal(size=(T,))))         # sigmoid -> (0, 1)
    # 模拟 KDA 异质通道衰减: 一半快衰减, 一半慢衰减
    alpha = np.zeros((T, dk))
    alpha[:, : dk // 2] = rng.uniform(0.55, 0.85, size=(T, dk // 2))
    alpha[:, dk // 2 :] = rng.uniform(0.95, 0.999, size=(T, dk // 2))

    # 1) 验证 DeltaNet
    o_dn_rec, s_dn_rec = deltanet_recurrent(q, k, v, beta)
    o_dn_chk, s_dn_chk = deltanet_chunkwise_parallel(q, k, v, beta, chunk_size=C)
    dn_out_err = np.max(np.abs(o_dn_rec - o_dn_chk))
    dn_st_err = np.max(np.abs(s_dn_rec - s_dn_chk))

    # 2) 验证 KDA
    o_kda_rec, s_kda_rec = kda_recurrent(q, k, v, beta, alpha)
    o_kda_chk, s_kda_chk = kda_chunkwise_parallel(q, k, v, beta, alpha, chunk_size=C)
    kda_out_err = np.max(np.abs(o_kda_rec - o_kda_chk))
    kda_st_err = np.max(np.abs(s_kda_rec - s_kda_chk))

    print("=== 数值等价性验证 (Recurrent vs Chunkwise WY Parallel) ===")
    print(f"DeltaNet | max |o_rec - o_chk| = {dn_out_err:.3e}, max |S_rec - S_chk| = {dn_st_err:.3e}")
    print(f"KDA      | max |o_rec - o_chk| = {kda_out_err:.3e}, max |S_rec - S_chk| = {kda_st_err:.3e}")
    assert dn_out_err < 1e-11 and dn_st_err < 1e-11
    assert kda_out_err < 1e-11 and kda_st_err < 1e-11
    print("✓ 全部通过！(误差在浮点机器精度 1e-14 ~ 1e-12 级别)\n")


def cos_sim(a: np.ndarray, b: np.ndarray) -> float:
    return float(np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b) + 1e-12))


def run_experiment_overwrite():
    """
    实验 A: 键值覆写 (Key Overwrite)
    同一个 key 被连续赋值 4 次 (v0 -> v1 -> v2 -> v3)，中间穿插其他正交/随机干扰 key。
    观察每次覆写后，用同一个 key 查询时，输出与“最新值”的余弦相似度。
    """
    rng = np.random.default_rng(7)
    dk, dv = 32, 32
    # 生成目标 key 和 4 个完全不同的目标 value
    k_target = rng.normal(size=dk)
    k_target /= np.linalg.norm(k_target)
    vals = [rng.normal(size=dv) for _ in range(4)]
    vals = [x / np.linalg.norm(x) for x in vals]

    # 构造序列: 每隔 12 步对 k_target 覆写一个新值 (T = 48)
    T = 48
    k_seq = np.zeros((T, dk))
    v_seq = np.zeros((T, dv))
    q_seq = np.tile(k_target, (T, 1))
    latest_v = np.zeros((T, dv))
    overwrite_steps = [0, 12, 24, 36]

    cur_v = vals[0]
    for t in range(T):
        if t in overwrite_steps:
            idx = overwrite_steps.index(t)
            k_seq[t] = k_target
            v_seq[t] = vals[idx]
            cur_v = vals[idx]
        else:
            # 构造与 k_target 近似正交的背景写入
            rand_k = rng.normal(size=dk)
            rand_k -= np.dot(rand_k, k_target) * k_target
            rand_k /= np.linalg.norm(rand_k)
            k_seq[t] = rand_k
            v_seq[t] = rng.normal(size=dv)
            v_seq[t] /= np.linalg.norm(v_seq[t])
        latest_v[t] = cur_v

    beta = np.full(T, 0.95)
    alpha_kda = np.full((T, dk), 0.98)

    o_lin, _ = linear_attention_recurrent(q_seq, k_seq, v_seq)
    o_dn, _ = deltanet_recurrent(q_seq, k_seq, v_seq, beta)
    o_kda, _ = kda_recurrent(q_seq, k_seq, v_seq, beta, alpha_kda)

    sim_lin = [cos_sim(o_lin[t], latest_v[t]) for t in range(T)]
    sim_dn = [cos_sim(o_dn[t], latest_v[t]) for t in range(T)]
    sim_kda = [cos_sim(o_kda[t], latest_v[t]) for t in range(T)]

    print("=== 实验 A: 同 Key 多次覆写 (最新值余弦相似度) ===")
    for step in [11, 23, 35, 47]:
        print(
            f"t={step:2d} | LinearAttn={sim_lin[step]:.3f} | "
            f"DeltaNet={sim_dn[step]:.3f} | KDA={sim_kda[step]:.3f}"
        )
    print()
    return {
        "T": T,
        "overwrite_steps": overwrite_steps,
        "linear": sim_lin,
        "deltanet": sim_dn,
        "kda": sim_kda,
    }


def run_experiment_multiscale():
    """
    实验 B: 多时间尺度通道分离 (为何需要 KDA 的逐通道 Diag(alpha)？)
    假设特征空间分为两组通道:
      - 慢通道 (前 half 维): t=0 写入一个“长期全局规则” (k_slow, v_slow)，后续希望长程保真。
      - 快通道 (后 half 维): t=0..15 写入陈旧的短期噪声，t=16..59 我们希望旧短期噪声快速清空，
        并在 t=40 写入新短期值后能纯净召回（不受旧噪声干扰）。
    比较:
      1) DeltaNet (无遗忘门): 快通道旧噪声永久滞留。
      2) GDN-Slow (标量 alpha=0.995): 长期保真，但短期旧噪声清不掉。
      3) GDN-Fast (标量 alpha=0.80): 短期清空了，但长期规则在 t=40 已被衰减成 0！
      4) KDA (慢通道 alpha=0.995, 快通道 alpha=0.80): 两者兼得！
    """
    rng = np.random.default_rng(2025)
    dk, dv = 16, 16
    half = dk // 2
    T = 60

    # 慢通道长期 key/val (仅占用前 half 维)
    k_slow = np.zeros(dk)
    k_slow[:half] = rng.normal(size=half)
    k_slow /= np.linalg.norm(k_slow)
    v_slow = rng.normal(size=dv)
    v_slow /= np.linalg.norm(v_slow)

    # 快通道干扰噪声 (仅占用后 half 维, 15 个非正交短期 key 反复写入造成干扰)
    k_fast_base = np.zeros(dk)
    k_fast_base[half:] = rng.normal(size=half)
    k_fast_base /= np.linalg.norm(k_fast_base)
    v_fast_old = rng.normal(size=dv)
    v_fast_old /= np.linalg.norm(v_fast_old)

    k_seq = np.zeros((T, dk))
    v_seq = np.zeros((T, dv))
    beta = np.full(T, 0.85)

    # t=0 写入长期记忆
    k_seq[0] = k_slow
    v_seq[0] = v_slow

    # t=1..10 在快通道区域写入旧的短期记忆
    for t in range(1, 11):
        jitter = np.zeros(dk)
        jitter[half:] = 0.25 * rng.normal(size=half)
        kf = k_fast_base + jitter
        kf /= np.linalg.norm(kf)
        k_seq[t] = kf
        v_seq[t] = v_fast_old

    # t=11..59 中间只做不相关操作(或微小噪声)，观察两个通道状态能量如何随时间演化
    for t in range(11, T):
        # 零写入步 (beta=0) 或无关正交步，纯粹观察遗忘动力学
        beta[t] = 0.0
        k_seq[t] = k_fast_base

    # 分别跟踪每个时刻:
    #   slow_retention(t) = || k_slow^T S_t ||  (理想值 -> 接近 0.85, 保持高能量!)
    #   fast_stale_leak(t) = || k_fast_base^T S_t || (t>10 后理想值 -> 迅速衰减到 0!)
    def track_energies(alpha_mat):
        S = np.zeros((dk, dv))
        slow_e, fast_e = [], []
        for t in range(T):
            S_tilde = alpha_mat[t, :, None] * S
            v_hat = k_seq[t] @ S_tilde
            S = S_tilde + beta[t] * np.outer(k_seq[t], v_seq[t] - v_hat)
            slow_e.append(float(np.linalg.norm(k_slow @ S)))
            fast_e.append(float(np.linalg.norm(k_fast_base @ S)))
        return slow_e, fast_e

    alpha_dn = np.ones((T, dk))
    alpha_gdn_slow = np.full((T, dk), 0.995)
    alpha_gdn_fast = np.full((T, dk), 0.85)
    alpha_kda = np.zeros((T, dk))
    alpha_kda[:, :half] = 0.995
    alpha_kda[:, half:] = 0.85

    res = {
        "T": T,
        "DeltaNet": track_energies(alpha_dn),
        "GDN (alpha=0.995)": track_energies(alpha_gdn_slow),
        "GDN (alpha=0.85)": track_energies(alpha_gdn_fast),
        "KDA (diag)": track_energies(alpha_kda),
    }

    print("=== 实验 B: 多时间尺度通道分离 (t=50 时状态读出幅值) ===")
    print("  目标: 长期通道幅值高 (≈0.7-0.85), 过期短期噪声幅值低 (≈0.00)")
    for name, val in res.items():
        if name == "T":
            continue
        se, fe = val
        print(f"  {name:20s} | 长期通道保留={se[50]:.3f} | 过期短期残留={fe[50]:.4f}")
    print()
    return res


if __name__ == "__main__":
    verify_equivalence()
    run_experiment_overwrite()
    run_experiment_multiscale()
