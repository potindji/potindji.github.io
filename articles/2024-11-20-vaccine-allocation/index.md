---
title: "Vaccine Allocation Under Heterogeneous Population Structure"
date: 2024-11-20
description: Population structure and supply constraints shape the trade-offs involved in vaccine prioritisation.
keywords:
  - Vaccine policy
  - Mathematical modelling
  - Population structure
---

<a class="back-to-blog" href="../../articles/">Back to blog</a>

# The allocation question

When vaccine supply is limited, should doses go first to people at greatest
risk of severe disease, or to groups with high contact rates who may contribute
more to transmission? The answer depends on the objective, supply level,
population structure, and assumptions about vaccine protection.

# An age-structured model

Partition the population into $n$ age groups. Let $C_{ij}$ describe contacts
between groups $i$ and $j$. A simple force of infection for group $i$ is:

$$
\lambda_i(t) = \beta \sum_j C_{ij} \frac{I_j(t)}{N_j}
$$

Vaccine effectiveness can reduce susceptibility, while waning immunity can
return vaccinated individuals to a susceptible state. These assumptions
influence both the timing and distribution of protection.

# Allocation as an optimisation problem

With daily dose capacity $V_{\max}$, an allocation model might minimise
cumulative deaths subject to a supply constraint:

$$
\min_{\{v_i\}} \int_0^T \sum_i \mu_i I_i(t)\,dt
\quad\text{subject to}\quad
\sum_i v_i(t)N_i \leq V_{\max}
$$

Here $v_i(t)$ represents vaccination in group $i$, and $\mu_i$ represents its
mortality risk. Alternative objectives could minimise infections, hospital
admissions, or inequities in health outcomes.

# Interpreting results

The preferred strategy can change with the objective and dose supply.
Contact-targeting may reduce transmission when supply is very constrained,
while prioritising groups at high risk may avert more deaths. These are
model-dependent trade-offs, not universal thresholds; decision-makers should
examine uncertainty, feasibility, and equity alongside predicted outcomes.
