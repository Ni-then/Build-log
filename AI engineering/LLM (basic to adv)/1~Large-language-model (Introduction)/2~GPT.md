# GPT ( generative pre-trained tranformer)

**pre-trained** : models already trained basic of the data it was provided

**Generative** : That we generate what comes next based on the context

**Transformer** : ek arch hai with the help of it we got the capability to process all the data in the world with the mechanism of attention

> in short tranformer apko ability de raha hai tu process the whole thing at once

for ex : india is a democractic country , the capital of india is new delhi

---

## Attention is all you need paper

ek baar meh pura sentense , paragraph book at once

with the help of transformer hmene ek he baar yeh puri line smjh li

**kaise kiya ?** we use concurrency and multi-processing ko use kiya , hmne alag alag cors meh eseh divide kiya ki ek he baar meh smjh geya

---

## problem

> the animal was crossing the road , and it go tired

yaha pr it animal ko point kra hai (humans)

toh model it ko animal ya road dono meh seh kuch bhe smjh skta hai

so eseh solve krne ke liye we develop **(attention mechanism : mai map kruga en sb chizo ko to create a meaning)**

---

## for eg

> virat uses a MRF bat

bat -> mammal , or wodden bat bhe ho skta hai

---

## Flowchart

```mermaid
flowchart TD
    A["GPT ( generative pre-trained tranformer)"] --> B["pre-trained"]
    A --> C["Generative"]
    A --> D["Transformer"]
    D --> E["mechanism of attention"]
    E --> F["process the whole thing at once"]
    E --> G["problem : it -> animal ya road ?"]
    E --> H["virat uses a MRF bat : bat -> mammal , or wodden bat"]
```