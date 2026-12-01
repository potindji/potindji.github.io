---
title: "Bayesian Nowcasting with Right-Truncated Surveillance Data"
date: 2025-01-10
description: Hierarchical Bayesian models can estimate current epidemic incidence while accounting for reporting delays.
keywords:
  - Statistical inference
  - Bayesian modelling
  - Surveillance
---

<a class="back-to-blog" href="../../articles/">Back to blog</a>

# The reporting-delay problem

Surveillance dashboards often show fewer cases for the most recent dates
because some infections have not yet been reported. This right truncation can
look like a sudden decline even when transmission has not changed.

Bayesian smoothing has been used to estimate current epidemic activity from
incomplete reporting data ([McGough et al., 2020](https://doi.org/10.1371/journal.pcbi.1007735)).

# A hierarchical model

Let $n_{t,d}$ be the number of cases with onset date $t$ reported after delay
$d$. One possible model is:

$$
n_{t,d} \mid \mu_t, p_d
\sim \operatorname{NegBin}(\mu_t p_d,\phi)
$$

Here, $\mu_t$ is latent incidence, $p_d$ is the probability of a reporting
delay of $d$ days, and $\phi$ controls dispersion. Incidence can be allowed to
vary smoothly over time:

$$
\log \mu_t = \log \mu_{t-1} + \varepsilon_t,
\qquad
\varepsilon_t \sim \mathcal{N}(0,\sigma^2)
$$

Recent incidence is then estimated from incomplete reports while accounting
for the delay distribution and uncertainty in model parameters.

# Stan model outline

```{code-block} stan
parameters {
  vector[T] log_mu;
  simplex[D] p;
  real<lower=0> phi;
  real<lower=0> sigma;
}
model {
  log_mu[1] ~ normal(0, 5);
  for (t in 2:T)
    log_mu[t] ~ normal(log_mu[t - 1], sigma);
  for (t in 1:T)
    for (d in 1:trunc_day[t])
      n[t, d] ~ neg_binomial_2(exp(log_mu[t]) * p[d], phi);
}
```

## Use with care

Nowcasts are only as useful as their data and assumptions. Reporting
mechanisms can change, recent observations may be sparse, and estimates should
be presented with uncertainty intervals rather than as exact counts.

# Data availability

No real-world surveillance data were used or analysed for this conceptual
article. The Stan code is an illustrative template; no incidence estimates
were generated.

# References

- McGough, S. F., Johansson, M. A., Lipsitch, M., & Menzies, N. A. (2020).
  [Nowcasting by Bayesian Smoothing: A flexible, generalizable model for
  real-time epidemic tracking](https://doi.org/10.1371/journal.pcbi.1007735).
  *PLOS Computational Biology, 16*(4), e1007735.
