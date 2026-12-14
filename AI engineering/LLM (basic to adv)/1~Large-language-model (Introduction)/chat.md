# Language

**Language** : set of words (vocabulary) which follows a set of rules (grammer) impart meaning (pichle context ke sath match ho )

> for eg : my name is nithen (impart meaning)

---

# Model

**Model** : mathematical approximation

for ex :

```text
Day1 --- home --- office ---20mins -- 5km
Day2 --- home --- office ---35mins -- Rain
Day3 --- home --- office ---10mins -- 5Km
```

```text
time = distance * (traffic) + weather
```

its a probably an equation thats try to fit many of the dots of the data in a way it can pridict the next point in the particular order

---

# language model

**language model = sequence prediction engine**

language model is a mathematical approximation thats predict the next word

> eg : virat kohli is a great ______
> cricketer

---

# large

**large** : parameters ,dataset ,compute (GPU) H100 GPU

**parameters** --> for ex :

```text
time = distance * (traffic) + weather
```

- in this case time predict krne ke liye distance ek parameter hai , traffic & weather bhe ek parameter hai
- aagr en parameters ko mai millions kr du billions kr du , so it becomes large

> **Note** : parameters seh hm predict krte hai

---

# parameters

1> large(usually 7 billions seh jyada wale) (LLM)
2> small (SLM)

---

# Flowchart

```mermaid
flowchart TD
    A["Language"] --> C["language model = sequence prediction engine"]
    B["Model : mathematical approximation"] --> C
    C --> D["large : parameters ,dataset ,compute (GPU)"]
    D --> E["parameters"]
    E --> F["1> large (LLM)"]
    E --> G["2> small (SLM)"]
```