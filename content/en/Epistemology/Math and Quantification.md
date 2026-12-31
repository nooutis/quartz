---
publish: true
title: Math and Quantification
created: 2026-12-27T13:43:07.378Z
modified: 2026-12-31T09:43:39.577Z
tags:
  - philosophy
  - math
---

[[Quantificazione e matematica|Italiano]]

Quantifying phenomena is essential because it allows us to transform reality into mathematical models, through which we can make predictions and act accordingly. The first problems arise when analyzing the mathematical structure of the very concept of measurement, and further problems emerge when attempting to apply a mathematical model to reality. These limitations are entirely independent of the quality of the instruments.
## Formal Limitations
### Measurement Scales
A measurement scale is a mathematical structure on which certain operations can be performed. In 1946, psychologist Stanley Smith Stevens proposed a classification of measurement scales based on the type of operations that can be performed on them. Specifically, four types of scales are distinguished[^1]:
1. **Nominal scale**: Numbers function exclusively as labels, and the only permitted operation is to establish equality or difference between two elements.
2. **Ordinal scale**: Numbers encode an order of preference or position, but the distances between two consecutive elements have no metric meaning. Compared to the nominal scale, ordering operations are added.
3. **Interval scale**: The differences between values are comparable and constant, but zero is conventional; therefore, it makes no sense to calculate direct ratios.
4. **Ratio scale**: There is an absolute zero that indicates the absence of the measured quantity; it is therefore possible to calculate direct ratios between two values.

Many pseudo-measurements common in the social sciences and in surveys arise from an unwarranted leap between these scales: the numerical result is clean, but its mathematical consistency depends on an assumption that the phenomenon does not justify. In modern statistical practice, the prohibition against applying certain means or tests to scales in the first two cases is still a matter of debate.
### Non-Measurable Sets
An even clearer limitation appears in measure theory: assuming the Axiom of Choice, even on the real line, it is not possible to assign a consistent measure to all of its subsets if the measure is required to satisfy the properties of normalization, translation invariance, and countable additivity simultaneously. The first explicit example of this impossibility was constructed in 1905 by Giuseppe Vitali[^2].
To construct it, consider the interval $[0,1)$ and define an equivalence relation between two real numbers $x$ and $y$ by setting $x \sim y$ if and only if their difference $x-y$ is a rational number. This relation partitions the interval into disjoint classes. Using the Axiom of Choice, one can construct a set $V \subset [0,1)$ by taking exactly one element from each class. Let us now consider the countable set $Q = \mathbb{Q} \cap (-1,1)$ and all translations $V + q$ as $q \in Q$ varies:
- Two distinct translations $V + q_1$ and $V + q_2$ are disjoint: indeed, if there existed $v_1, v_2 \in V$ such that $v_1 + q_1 = v_2 + q_2$, then $v_1 - v_2 = q_2 - q_1 \in \mathbb{Q}$, so $v_1 \sim v_2$, which implies $v_1 = v_2$ and therefore $q_1 = q_2$.
- The union of the translations covers the entire interval $[0, 1)$ and is contained in $(-1, 2)$:

$$[0, 1) \subseteq \bigcup_{q \in Q} (V + q) \subseteq (-1, 2).$$

- If there were a measure $\mu$ defined on all subsets of $\mathbb{R}$, invariant under translation, $\sigma$-additive, and such that $\mu([a, b)) = b - a$, then the following must hold:

$$1 \le \sum_{q \in Q} \mu(V + q) = \sum_{q \in Q} \mu(V) \le 3.$$
This inequality cannot be satisfied: if $\mu(V) = 0$, then the sum is 0 and the inequality is false; whereas if $\mu(V) > 0$, then the sum is equal to $+\infty$, since it is the infinite sum of equal positive terms. The set $V$ is therefore non-measurable: the ZFC axiomatic system does not allow for the definition of a measure that simultaneously satisfies the required properties over the entire power set of $\mathbb{R}$. There exists an axiomatic model, called the Solovay model, which allows all elements of the power set of $\mathbb{R}$ to be measurable: it consists of abandoning the Axiom of Choice, which is replaced by a weaker axiom—namely, dependent choice—and assuming the existence of an inaccessible cardinal[^3].
## Epistemic, Dynamic, and Statistical Limitations
When moving from the model to real-world processes, formal constraints are accompanied by limitations of various kinds.
### Risk and Uncertainty According to Knight
In 1921, Frank Knight distinguished between risk and uncertainty: the former occurs when future outcomes are known and it is possible to assign a reliable probability distribution to them; the latter occurs when there is no basis for assigning such a distribution or, indeed, when not all possible future outcomes are known[^4]. In particular, one can distinguish between parametric uncertainty—due to the impossibility of translating a set of possible events into a probability distribution—and radical uncertainty, when it is not even possible to define the set of possible events with certainty.
The problem is no longer purely mathematical but concerns the difficulties of modeling reality.
### Absence of Expected Value and Variance
Even when the probability distribution is known and exact, it is possible to have no finite expected value or variance, as in the case of the Cauchy distribution. Its density function is given by:
$$ f(x) = \frac{1}{\pi (1+x^2)}.$$
The curve satisfies the conditions for a probability density function and is even smooth; however, the integral $\int_{-\infty}^{\infty} |x|\,f(x)\,dx$ diverges, which means that there is no expected value or variance. The law of large numbers also fails for this distribution: $\bar{X}_n = \frac{1}{n}\sum_{i=1}^{n} X_i$, that is, the sample mean of $n$ independent random variables with a Cauchy distribution, has the same distribution as a single observation. The same problem also holds for Pareto distributions, for which $P(X > x) = (x / x_m)^{-\alpha}$, with a fixed $x_m$. The $k$-th moment converges only for $k<\alpha$: it follows that for $\alpha \leq 2$ the variance does not exist, while for $\alpha \leq 1$ the expected value does not exist either.
### Non-Ergodicity
A third limitation arises when applying the expected value to processes that unfold over time. A system is ergodic when the average calculated over a large number of parallel copies at the same instant (ensemble average) coincides with the average calculated along a single trajectory observed for a sufficiently long time (time average). As highlighted by Ole Peters in the field of economics[^5], the ensemble average and the time average can even have opposite signs. Consider, for example, a game in which, upon flipping a fair coin, one gains 50% on heads and loses 40% on tails. The ensemble average is:
$$\mathbb{E}\!\left[\frac{W_{t+1}}{W_t}\right] = \frac{1.5 + 0.6}{2} = 1.05,$$
which suggests an expected gain of 5% per round, and the expected value at round $T$ is $\mathbb{E}[W_T/W_0] = (1.05)^T \to \infty$. Along an individual’s single trajectory, however, the factors multiply, and the average exponential growth rate is governed by the mean of the logarithms:
$$ g = \lim_{T \to \infty} \frac{1}{T} \ln\!\left(\frac{W_T}{W_0}\right) = \frac{1}{2}\ln(1.5) + \frac{1}{2}\ln(0.6) = \frac{1}{2}\ln(0.9) \approx -0.0527, $$
which corresponds to a typical factor per flip of $\sqrt{0.9} \approx 0.9487$, equivalent to a loss of approximately 5.1% per round. The expected value tends to $+\infty$ because a very small number of lucky players skew the group’s average upward, while nearly all players tend to lose their entire wealth.
### Deterministic Chaos and the Prediction Horizon
Yet another barrier arises in cases of deterministic chaos: in these cases, a system’s behavior is completely determined by physical laws, but its future state is very difficult to predict. A simple example is the logistic map studied by Robert May in 1976 in population dynamics[^6]:
$$ x_{n+1} = r\,x_n(1 - x_n), \qquad x_n \in [0, 1], \quad r \in [0, 4]. $$
When $r$ exceeds 3, a cascade of period doublings begins, accumulating around $r \approx 3.5699$, until the system becomes fully chaotic and aperiodic for $r = 4$.
In the continuous case, the classic example is the system of three ordinary differential equations introduced by Edward Lorenz in 1963 as a simplified model of atmospheric convection[^7]:
$$ \dot{x} = \sigma(y - x), \qquad \dot{y} = x(\rho - z) - y, \qquad \dot{z} = xy - \beta z,$$
which, with the classic values $\sigma = 10$, $\rho = 28$, and $\beta = \frac{8}{3}$, generates a particular attractor with a fractal structure. In all chaotic dynamics, two trajectories starting from initial conditions separated by an infinitesimal error $\delta_0 > 0$ diverge exponentially:
$$ \delta (t) \approx \delta _0 e ^{\lambda t}  $$
where $\lambda>0$ is the largest Lyapunov exponent, which measures the rate at which nearby trajectories diverge. Given a maximum error threshold, the prediction horizon satisfies the condition $\delta_0 e^{\lambda t_{\max}} = \Delta$, that is:
$$ t_{\max} \approx \frac{1}{\lambda} \ln\!\left(\frac{\Delta}{\delta_0}\right). $$
The crucial aspect is the logarithmic dependence on $\delta_0$: to double the prediction horizon, the initial error must be reduced by an exponential factor. Any finite floating-point numerical representation introduces rounding errors that chaotic dynamics amplify exponentially until the initial information of the individual trajectory is erased. This does not make all quantification impossible, as the statistical properties of the system can remain stable and quantitatively analyzable.

## Conclusions
Quantification faces a layered set of formal and axiomatic constraints in the definition of magnitude and measurement—statistical when certain properties cease to hold, and dynamic and epistemic when time or uncertainty are relevant factors. Recognizing these constraints means not attributing to quantification a power that it does not possess.



[^1]: Stevens, S. S. (1946). On the theory of scales of measurement. *Science*, *103*(2684), 677–680. https://doi.org/10.1126/science.103.2684.677

[^2]: Vitali, G. (1905). *Sul problema della misura dei gruppi di punti di una retta*. Tipografia Gamberini e Parmeggiani.

[^3]: Solovay, R. M. (1970). A model of set-theory in which every set of reals is Lebesgue measurable. *Annals of Mathematics*, 92(1), 1–56. https://doi.org/10.2307/1970696

[^4]: Knight, F. H. (1921). *Risk, uncertainty, and profit*. Houghton Mifflin Company.

[^5]: Peters, O. (2019). The ergodicity problem in economics. *Nature Physics*, *15*, 1216–1221. https://doi.org/10.1038/s41567-019-0732-0

[^6]: May, R. M. (1976). Simple mathematical models with very complicated dynamics. *Nature*, *261*, 459–467. https://doi.org/10.1038/261459a0

[^7]: Lorenz, E. N. (1963). Deterministic nonperiodic flow. *Journal of the Atmospheric Sciences*, *20*(2), 130–141. https://doi.org/10.1175/1520-0469(1963)020%3C0130:DNF%3E2.0.CO;2