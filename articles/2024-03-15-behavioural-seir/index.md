---
title: "Extending the SEIR Framework: Behavioural Feedbacks and Multiple Waves"
date: 2024-03-15
description: Coupling epidemic dynamics with adaptive human behaviour can produce multiple waves without new variants or waning immunity.
keywords:
  - Mathematical modelling
  - Behavioural epidemiology
  - SEIR
---

<a class="back-to-blog" href="../../articles/">Back to blog</a>

# Motivation

Second and third waves do not always require a new variant or a change in
immunity. Human behaviour can adapt to perceived risk, changing contact
patterns as prevalence rises and falling back as perceived risk declines.

# Behavioural feedback

One simple model lets the transmission rate decrease with current prevalence:

$$
\beta(t) = \beta_0 \exp\left(-\kappa \frac{I(t)}{N}\right)
$$

Here, $\kappa \geq 0$ represents behavioural sensitivity. The effective
reproduction number becomes:

$$
\mathcal{R}_t =
\frac{\beta_0}{\gamma}
\exp\left(-\kappa I(t)/N\right)
\frac{S(t)}{N}
$$

When cases rise, people may reduce contacts or take other precautions. When
cases fall, those precautions may relax. This feedback can reshape epidemic
trajectories and create conditions for later resurgences.

[Models of infectious disease spread have examined the effects of adaptive
human behaviour](https://doi.org/10.1098/rsif.2010.0142).

# A simple simulation

The following R outline compares three behavioural-sensitivity values in an
SEIR model. It is illustrative: parameter values and assumptions should be
adapted and validated for any applied analysis.

```{code-block} r
seir_b <- function(t, y, p) {
  with(as.list(c(y, p)), {
    N <- S + E + I + R
    beta_t <- beta0 * exp(-kappa * I / N)
    list(c(
      -beta_t * S * I / N,
      beta_t * S * I / N - sigma * E,
      sigma * E - gamma * I,
      gamma * I
    ))
  })
}

for (kappa in c(0, 5, 20)) {
  # Integrate the SEIR system using the chosen initial conditions.
  # Compare prevalence trajectories across values of kappa.
}
```

In this model, stronger behavioural feedback can reduce the initial peak.
Whether it produces later waves depends on the assumptions about how behaviour
changes over time; the outcome is not guaranteed by the equation alone.

# Data availability

No empirical data were used or generated for this conceptual article. The
equations and R code outline are illustrative.

# References

- Funk, S., Salathé, M., & Jansen, V. A. A. (2010). [Modelling the influence
  of human behaviour on the spread of infectious diseases: a
  review](https://doi.org/10.1098/rsif.2010.0142). *Journal of the Royal
  Society Interface, 7*(50), 1247-1256.
