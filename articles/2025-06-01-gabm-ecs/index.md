---
title: "Generative Agent-Based Models for Epidemic Simulation"
date: 2025-06-01
description: An entity-component architecture can represent heterogeneous behaviour and social contact in epidemic simulations.
keywords:
  - Agent-based models
  - Machine learning
  - Epidemic simulation
---

<a class="back-to-blog" href="../../articles/">Back to blog</a>

# Why model behaviour?

Agent-based epidemic models represent individual people and their interactions.
Behaviour is often represented with fixed rules. Generative approaches explore
whether context-sensitive decisions can instead be represented using agents
with different health states, histories, and social connections.
Generative agents have been explored as simulated human-behaviour systems
([Park et al., 2023](https://doi.org/10.1145/3586183.3606763)).

Such approaches are experimental. A language model does not automatically
produce realistic behaviour, and simulations require careful validation,
reproducibility, and safeguards against unsupported conclusions.

# An entity-component architecture

An entity-component system separates individual entities from the data and
logic used to update them. An epidemic simulation might represent:

```text
Entity
  ├── DiseaseState:  status, days_in_state
  ├── Profile:       age group, risk tolerance
  ├── Memory:        known cases, prior decisions
  ├── Behaviour:     precautions, vaccine intention
  └── SocialGraph:   contacts, information exposure
```

Systems update entities that share the required components. This can help keep
disease progression, contact transmission, and behaviour logic modular.

# A decision-loop sketch

At each simulation step, an agent's state and recent information can be passed
to a decision component. The result should be constrained to structured,
auditable outputs:

```{code-block} python
def build_agent_context(profile, disease, memory, community):
    return {
        "age_group": profile.age_group,
        "health_state": disease.status,
        "known_sick_contacts": len(memory.known_sick),
        "community_prevalence": community.prevalence,
    }
```

Any generated decision must be treated as a model assumption, not an
observation about real people. Evaluation should measure sensitivity to
prompts, model versions, randomness, and alternative behavioural assumptions.

# Data availability

No individual-level data or simulation outputs were used or generated for
this conceptual article. The code example is illustrative.

# References

- Park, J. S., O'Brien, J. C., Cai, C. J., Morris, M. R., Liang, P., &
  Bernstein, M. S. (2023). [Generative Agents: Interactive Simulacra of Human
  Behavior](https://doi.org/10.1145/3586183.3606763). *Proceedings of the 36th
  Annual ACM Symposium on User Interface Software and Technology*.
