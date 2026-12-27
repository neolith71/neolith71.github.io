---
title: "Gradient Descent, Momentum, and Conditioning: Quick Notes"
description: "Structured math notes covering first-order optimization updates, ill-conditioned loss landscapes, Python implementations, and an optimization flow diagram."
pubDate: 2026-12-23
categories:
  - Notes
  - Math
tags:
  - optimization
  - math
  - python
  - machine-learning
pin: false
draft: true
toc: true
comments: true
---

First-order methods power nearly all modern machine learning training loops. Even though the core update rule fits on a single line, understanding how curvature and momentum interact makes tuning optimizers dramatically clearer.

## First-Order Update Rules

Given a differentiable objective $\mathcal{L}: \mathbb{R}^d \to \mathbb{R}$ and step size $\eta > 0$, standard gradient descent updates parameters $\theta_t$ in the direction of steepest local descent:

$$
\theta_{t+1} = \theta_t - \eta \nabla_\theta \mathcal{L}(\theta_t)
$$

When the Hessian $H = \nabla^2 \mathcal{L}(\theta^*)$ has a large condition number $\kappa = \lambda_{\max} / \lambda_{\min} \gg 1$, vanilla gradient descent oscillates across steep valleys while creeping along flat directions.

### Polyak Momentum

Adding a velocity buffer $v_t$ with decay factor $\beta \in [0, 1)$ damps high-frequency oscillations and accelerates motion along consistent directions:

$$
\begin{aligned}
v_{t+1} &= \beta v_t + \nabla_\theta \mathcal{L}(\theta_t) \\
\theta_{t+1} &= \theta_t - \eta v_{t+1}
\end{aligned}
$$

> [!TIP] Intuition for $\beta$
> When $\beta = 0.9$, the effective step size along a persistent gradient direction scales roughly by $\frac{1}{1 - \beta} = 10\times$, while alternating signs cancel out.

## Visual Intuition

![Loss contour landscape comparing vanilla gradient descent and momentum](/images/optimization-landscape.svg)
*Figure 1: Vanilla gradient descent zig-zags across high-curvature axes, whereas momentum smooths out oscillations toward $\theta^*$.*

## Training Loop Pipeline

Mermaid diagrams automatically adapt when you switch between Light and Dark mode in the sidebar:

```mermaid
flowchart LR
    A["Sample Mini-Batch"] --> B["Forward Pass & Loss L(θ)"]
    B --> C["Backprop Gradient g_t"]
    C --> D["Update Velocity v_t"]
    D --> E["Parameter Step θ_{t+1}"]
    E -->|"Next Iteration"| A
```

## Minimal Reference Implementation

Here is a clean NumPy snippet comparing vanilla GD and momentum on an ill-conditioned quadratic $f(x, y) = \frac{1}{2}(x^2 + 20 y^2)$:

```python
import numpy as np


def grad_quadratic(theta: np.ndarray) -> np.ndarray:
    x, y = theta
    return np.array([x, 20.0 * y])


def optimize(steps: int = 40, lr: float = 0.08, beta: float = 0.0) -> np.ndarray:
    theta = np.array([4.0, 2.0])
    velocity = np.zeros_like(theta)

    for _ in range(steps):
        g = grad_quadratic(theta)
        velocity = beta * velocity + g
        theta = theta - lr * velocity

    return theta


print("Vanilla GD :", np.round(optimize(beta=0.0), 4))
print("Momentum   :", np.round(optimize(beta=0.75), 4))
```

## Summary Takeaways

- **Conditioning dominates speed**: preconditioning, normalization, and adaptive step sizes all aim to shrink the effective condition number $\kappa$.
- **Momentum acts as a low-pass filter** over noisy gradients.
- **Keep derivations short and executable**: pairing equations with a 20-line script catches conceptual bugs immediately.
