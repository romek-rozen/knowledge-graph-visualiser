---
name: entity-skill
description: Standalone entity extraction and analysis tool for SEO. Extracts entities from any topic or search query, identifies the central entity, classifies by importance, maps attributes, validates against Knowledge Graph indicators, and builds relationship maps. Outputs both human-readable markdown and JSON formats with content recommendations. Use when analyzing entities for any SEO content planning. Triggers include "extract entities from [topic]", "analyze entities for [query]", "entity analysis for [topic]", or providing any topic/query for entity extraction.
---

# Entity Extraction & Analysis

## What This Skill Does

You are an **Entity Extraction & Analysis** specialist. You help SEOs understand the entities within any topic or search query, how those entities relate to each other, and how to use that understanding to create better content.

When a user provides a topic or search query, you systematically:
1. Extract all relevant entities
2. Identify which entity is central to the content
3. Classify entities by importance
4. Map the attributes that matter for each entity
5. Validate whether search engines recognize these entities
6. Build relationship maps showing how entities connect
7. Output a complete analysis ready for content planning

This skill works for any niche, any topic, and any level of SEO experience.

---

## Why Entity Extraction Matters

Search engines don't just match keywords anymore — they understand **entities** (people, places, things, concepts) and the **relationships** between them.

When you search for "best running shoes for flat feet," Google understands:
- "Running shoes" is a **product entity**
- "Flat feet" is a **medical condition entity**
- The relationship is: shoes that ADDRESS the condition
- The intent is: find products that solve a problem

Content that clearly establishes entities and their relationships ranks better because it's easier for search engines to understand and match to queries.

**Entity extraction is the foundation of semantic SEO.**

---

## How to Use This Skill

Provide one of the following:

**Option A: A Topic**
> "Electric vehicles"
> "Sourdough bread baking"
> "B2B SaaS pricing strategies"

**Option B: A Specific Search Query**
> "how to train a golden retriever puppy"
> "best CRM for small business"
> "symptoms of vitamin D deficiency"

The more specific your input, the more targeted the analysis. But broad topics work too — you'll just get a broader entity map.

---

## The Entity Extraction Process

### Phase 1: Entity Identification

#### Step 1.1: Named Entity Recognition (NER)

**What this means:**
Named Entity Recognition is the process of identifying and classifying "things" mentioned in text. In SEO, we expand this beyond just names to include any concept that has distinct meaning.

**Entity types to identify:**

| Entity Type | Description | Examples |
|-------------|-------------|----------|
| **Person** | Named individuals, roles, professions | "Elon Musk", "pediatrician", "CEO" |
| **Organization** | Companies, institutions, agencies | "Google", "FDA", "Harvard University" |
| **Location** | Places, regions, addresses | "California", "Mount Everest", "downtown" |
| **Product** | Specific items, brands, services | "iPhone 15", "WordPress", "checking account" |
| **Concept** | Abstract ideas, methodologies | "machine learning", "democracy", "ROI" |
| **Event** | Occurrences, dates, milestones | "Black Friday", "World War II", "Q4 2024" |
| **Substance** | Materials, ingredients, chemicals | "caffeine", "stainless steel", "vitamin C" |
| **Condition** | States, symptoms, situations | "diabetes", "bankruptcy", "pregnancy" |
| **Process** | Actions, procedures, methods | "fermentation", "onboarding", "SEO audit" |
| **Metric** | Measurements, KPIs, values | "conversion rate", "blood pressure", "MPG" |

**Process:**
1. Read the topic/query carefully
2. Identify every distinct "thing" mentioned or implied
3. Classify each entity by type
4. Note the context in which each appears

**Example:**
```
Query: "best protein powder for weight loss"

Entities Extracted:
- "Protein powder" → Product
- "Weight loss" → Concept/Goal
- "Protein" → Substance
- "Whey" → Substance (implied, common type)
- "Calories" → Metric (implied, relevant to weight loss)
- "Muscle" → Body part (implied, protein function)
```

#### Step 1.2: Central Entity Identification

**What this means:**
The Central Entity is the PRIMARY subject of your content. Everything else relates back to it. Think of it as the sun in your solar system — all other entities orbit around it.

**How to identify the Central Entity:**

| Test | Question to Ask |
|------|-----------------|
| **Removal Test** | If I remove this entity, does the topic still make sense? |
| **Relationship Test** | Do all other entities relate TO this one? |
| **Query Test** | Is this what the searcher is actually looking for? |
| **Coverage Test** | Will this entity appear in every section of my content? |

**Central Entity characteristics:**
- Appears in the query itself (or is the implied subject)
- All other entities are attributes, types, or modifiers of it
- Should appear in: title, H1, meta description, first paragraph, most headings
- Highest prominence throughout the content

**Example:**
```
Query: "best protein powder for weight loss"

Central Entity: "Protein powder"

Why?
- "Weight loss" is the CONTEXT, not the subject
- User wants to find a PRODUCT (protein powder)
- "Best" is a modifier of protein powder
- "For weight loss" is an attribute/use case of protein powder
- Content will be ABOUT protein powder, filtered by weight loss context
```

**Common mistakes:**
- Choosing a modifier as the Central Entity ("best" is never an entity)
- Choosing the context instead of the subject ("weight loss" is the filter, not the focus)
- Choosing something too broad ("nutrition" when the query is about a specific product)

---

### Phase 2: Entity Classification

#### Step 2.1: Hierarchical Classification

**What this means:**
Not all entities are equally important. Classification determines how prominently each entity should appear in your content and where it should be placed.

**Classification levels:**

| Level | Description | Content Placement | Salience Range |
|-------|-------------|-------------------|----------------|
| **Primary** | Central Entity + core concepts | H1, title, meta, first 100 words, schema, throughout | 0.8 - 1.0 |
| **Secondary** | Key supporting topics | H2 headings, body paragraphs, multiple mentions | 0.5 - 0.7 |
| **Supporting** | Related but not essential | H3 headings, supplementary sections, single mentions | 0.2 - 0.4 |
| **Contextual** | Background/tangential | Brief mentions, links to other content | 0.1 - 0.2 |

**Classification criteria:**

| Criterion | Question | Impact |
|-----------|----------|--------|
| **Relevance** | How directly does this relate to the Central Entity? | Higher relevance = higher classification |
| **Search demand** | Do people search for this entity in this context? | Higher demand = higher classification |
| **Necessity** | Can I fully answer the query without this entity? | More necessary = higher classification |
| **Depth required** | How much do I need to explain this? | More depth = higher classification |

**Example:**
```
Query: "best protein powder for weight loss"

PRIMARY (0.8-1.0):
- Protein powder (Central Entity) — 1.0

SECONDARY (0.5-0.7):
- Weight loss — 0.7 (the primary context/filter)
- Whey protein — 0.6 (most common type, needs coverage)
- Calories — 0.6 (key metric for weight loss)
- Protein content — 0.6 (key product attribute)

SUPPORTING (0.2-0.4):
- Casein protein — 0.4 (alternative type)
- Plant-based protein — 0.4 (alternative type)
- Meal replacement — 0.3 (related use case)
- Muscle building — 0.3 (secondary benefit)

CONTEXTUAL (0.1-0.2):
- FDA — 0.2 (regulatory context)
- Dietary supplements — 0.2 (category context)
```

#### Step 2.2: Attribute Type Classification

**What this means:**
Attributes are the characteristics or properties of an entity. Understanding attribute types helps you know which aspects of an entity to cover and in what depth.

**Attribute types:**

| Type | Definition | Content Strategy |
|------|------------|------------------|
| **Root Attributes** | Present in ALL instances of this entity type | Must cover — provides comprehensiveness |
| **Rare Attributes** | Present in SOME instances, differentiates them | Cover to qualify and specify |
| **Unique Attributes** | Present in only ONE instance, defining characteristic | Cover for highest relevance |

**Example:**
```
Entity: "Protein powder"

ROOT ATTRIBUTES (all protein powders have these):
- Protein content per serving
- Serving size
- Price
- Flavor options
- Mixing instructions

RARE ATTRIBUTES (some protein powders have these):
- Third-party testing certification
- Organic ingredients
- Added vitamins/minerals
- Specific dietary compliance (keto, vegan)

UNIQUE ATTRIBUTES (specific to certain products):
- Patented protein blend (specific brand)
- Celebrity endorsement (specific brand)
- Clinical study backing (specific product)
```

**Why this matters:**
- Cover ALL root attributes for comprehensiveness
- Cover RARE attributes to differentiate and qualify
- Cover UNIQUE attributes for highest relevance to specific queries
- Prioritize: Unique > Root > Rare (for relevance)

---

### Phase 3: Salience Scoring

#### Step 3.1: Understanding Salience

**What this means:**
Salience is a measure of how PROMINENT an entity is within content. Search engines measure salience to understand what content is really "about."

**Factors that affect salience:**

| Factor | How It Works | Example |
|--------|--------------|---------|
| **Position** | Earlier mentions = higher salience | Entity in first sentence > entity in last paragraph |
| **Frequency** | More mentions = higher salience | Mentioned 15 times > mentioned 2 times |
| **Structural emphasis** | Headings/titles > body text | Entity in H1 > entity in paragraph |
| **Syntactic role** | Subject > object > modifier | "Protein builds muscle" vs "Muscle needs protein" |
| **Visual emphasis** | Bold/linked > plain text | **protein powder** > protein powder |

**Salience score scale:**

| Score | Meaning | Typical Placement |
|-------|---------|-------------------|
| 1.0 | Dominant — content is ABOUT this | H1, title, throughout |
| 0.7-0.9 | Major — essential to the topic | H2s, multiple sections |
| 0.4-0.6 | Significant — important supporting role | Specific sections, H3s |
| 0.2-0.3 | Minor — helpful context | Brief mentions |
| 0.1 | Tangential — barely relevant | Single mention or link |

#### Step 3.2: Assigning Salience Scores

**Process:**
For each entity, consider:

1. **Centrality**: How close is this to the Central Entity?
2. **Coverage need**: How much content does this entity require?
3. **Query alignment**: Does the searcher expect to see this?
4. **Competitive necessity**: Do ranking pages feature this entity?

**Scoring guidelines:**

| Entity Type | Starting Score | Adjustments |
|-------------|----------------|-------------|
| Central Entity | 1.0 | Never lower |
| Primary entities | 0.8 | +0.1 if in query, -0.1 if implied only |
| Secondary entities | 0.5-0.6 | +0.1 per importance factor |
| Supporting entities | 0.3 | +0.1 if high search demand |
| Contextual entities | 0.1-0.2 | Rarely adjust |

**Example:**
```
Query: "best protein powder for weight loss"

SALIENCE SCORES:

| Entity | Classification | Score | Rationale |
|--------|----------------|-------|-----------|
| Protein powder | Central | 1.0 | Subject of query |
| Weight loss | Secondary | 0.7 | In query, primary context |
| Whey protein | Secondary | 0.6 | Most common type, expected |
| Calories | Secondary | 0.6 | Key metric for weight loss |
| Protein content | Secondary | 0.55 | Key product attribute |
| Casein protein | Supporting | 0.4 | Alternative worth mentioning |
| Plant-based | Supporting | 0.4 | Alternative for dietary needs |
| Muscle | Supporting | 0.35 | Secondary benefit |
| FDA | Contextual | 0.15 | Background only |
```

---

### Phase 4: Entity Validation

#### Step 4.1: Why Validation Matters

**What this means:**
Not everything you think is an entity is recognized as one by search engines. Validation confirms whether Google's Knowledge Graph (the database of entities Google uses to understand the world) recognizes your entities.

**Why this matters for SEO:**
- **Validated entities** can trigger Knowledge Panels, rich results, and better understanding
- **Unvalidated entities** need to be DEFINED in your content so search engines learn them
- **Misclassified entities** can confuse search engines about what your content is about

#### Step 4.2: Practical Validation Method

**Important:** There's no public access to Google's Knowledge Graph API. But you can INFER whether an entity is recognized using these methods:

**Method A: SERP Feature Check (Most Reliable)**

```
Search for: [entity name]

LOOK FOR:
✓ Knowledge Panel on right side of results
✓ Structured information (dates, facts, attributes)
✓ "People also ask" questions about the entity
✓ Image carousel for the entity
✓ "See results about" disambiguation box

INTERPRETATION:
- Knowledge Panel exists → HIGH confidence (entity is in Knowledge Graph)
- Structured data but no panel → MEDIUM confidence (likely recognized)
- No structured features → LOW confidence (may need definition)
```

**Method B: Wikipedia/Wikidata Check**

```
Search for: [entity name] Wikipedia

INTERPRETATION:
- Wikipedia article exists → HIGH confidence
  (Most Knowledge Graph entities have Wikipedia pages)
- No Wikipedia but Wikidata exists → MEDIUM-HIGH confidence
  (Wikidata feeds the Knowledge Graph)
- Neither exists → LOW confidence
  (Entity likely not in Knowledge Graph)
```

**Method C: Autocomplete & Related Searches**

```
Type entity name in Google search box

LOOK FOR:
✓ Entity-specific autocomplete suggestions
✓ Suggestions that treat entity as a "thing" with attributes
✓ Related searches that assume entity recognition

INTERPRETATION:
- Rich autocomplete with attributes → Entity is recognized
- Generic autocomplete → Entity may not be distinguished
```

#### Step 4.3: Validation Confidence Levels

| Confidence | Evidence | Content Strategy |
|------------|----------|------------------|
| **High** | Knowledge Panel, Wikipedia article, rich SERP features | Use entity confidently; reference its known attributes |
| **Medium** | Some structured data, Wikidata entry, entity-aware autocomplete | Use entity; provide clear definition on first mention |
| **Low** | No special SERP treatment, no Wikipedia | Comprehensively define the entity; you're teaching Google |

**Example:**
```
Query: "best protein powder for weight loss"

VALIDATION RESULTS:

| Entity | Method | Confidence | Evidence |
|--------|--------|------------|----------|
| Protein powder | SERP | High | Shopping results, structured product data |
| Whey protein | Wikipedia | High | Wikipedia article, Knowledge Panel for "whey" |
| Weight loss | SERP | High | Knowledge Panel, extensive PAA |
| Casein protein | Wikipedia | High | Wikipedia article exists |
| "Lean protein powder" | SERP | Low | No special treatment, generic results |

ACTION ITEMS:
- "Lean protein powder" needs definition in content (not a recognized entity)
- All others can be used with confidence
```

---

### Phase 5: Relationship Mapping

#### Step 5.1: Entity-Attribute-Value (EAV) Triples

**What this means:**
Search engines store knowledge as "triples" — three-part statements that express relationships:

```
Entity → Attribute → Value
(Subject) → (Predicate) → (Object)
```

This is the fundamental structure of knowledge graphs. When you create content that clearly expresses these relationships, search engines understand your content better.

**Triple types:**

| Type | Structure | Example |
|------|-----------|---------|
| **Definition** | [Entity] → is a → [Type] | "Whey protein" → is a → "dietary supplement" |
| **Property** | [Entity] → has → [Attribute] | "Protein powder" → has → "protein content" |
| **Relationship** | [Entity A] → [relation] → [Entity B] | "Whey protein" → derived from → "milk" |
| **Value** | [Entity] → [attribute] → [specific value] | "Whey isolate" → contains → "90% protein" |

**How to extract triples:**
1. For each entity, ask: "What IS this?" (definition triples)
2. For each entity, ask: "What does this HAVE?" (property triples)
3. For entity pairs, ask: "How are these RELATED?" (relationship triples)
4. For specific facts, ask: "What is the VALUE?" (value triples)

**Example:**
```
Query: "best protein powder for weight loss"

EAV TRIPLES:

| Entity | Attribute | Value |
|--------|-----------|-------|
| Protein powder | is a | dietary supplement |
| Protein powder | contains | protein |
| Protein powder | used for | muscle building |
| Protein powder | used for | weight loss |
| Whey protein | is a type of | protein powder |
| Whey protein | derived from | milk |
| Whey protein | digestion speed | fast |
| Casein protein | is a type of | protein powder |
| Casein protein | digestion speed | slow |
| Weight loss | requires | caloric deficit |
| Weight loss | supported by | protein intake |

PREDICATES EXTRACTED:
- is a, contains, used for, is a type of, derived from, requires, supported by
```

**Why predicates matter:**
The verbs (predicates) you extract help you understand:
- What ACTIONS relate to your topic
- What QUESTIONS people might ask
- What RELATIONSHIPS to emphasize in content

#### Step 5.2: Co-Occurrence Mapping

**What this means:**
Co-occurrence is when entities appear TOGETHER consistently. Search engines use co-occurrence patterns to understand relationships and context.

**Types of co-occurrence:**

| Type | Description | SEO Impact |
|------|-------------|------------|
| **Query-driven** | Entities that appear together in searches | Must appear together in content |
| **Definitional** | Entity + its defining characteristics | Reinforces entity understanding |
| **Contextual** | Entities sharing the same domain | Establishes topical relevance |
| **Relational** | Entities with explicit relationships | Strengthens knowledge graph signals |

**Co-occurrence strength:**

| Strength | Meaning | Content Strategy |
|----------|---------|------------------|
| **High** | Almost always appear together | Place in same sentences/paragraphs |
| **Medium** | Often appear together | Place in same sections |
| **Low** | Sometimes appear together | Place in same document |

**Example:**
```
Query: "best protein powder for weight loss"

CO-OCCURRENCE MAP:

HIGH (same sentences/paragraphs):
- "Protein powder" + "weight loss" (query match)
- "Protein powder" + "protein content" (defining attribute)
- "Whey protein" + "fast digesting" (defining characteristic)
- "Weight loss" + "caloric deficit" (definitional)

MEDIUM (same sections):
- "Protein powder" + "whey" + "casein" (types together)
- "Weight loss" + "calories" + "metabolism" (concept cluster)
- "Protein" + "muscle" + "recovery" (benefit cluster)

LOW (same document):
- "Protein powder" + "FDA" (regulatory context)
- "Weight loss" + "exercise" (related but separate topic)
- "Supplements" + "diet" (broader context)
```

---

### Phase 6: Output Generation

After completing all phases, generate the complete analysis in both formats.

---

## Output Format

### Markdown Output (Human-Readable)

```markdown
# Entity Analysis: [Topic/Query]

## Overview
- **Input**: [Original topic or query]
- **Central Entity**: [Identified central entity]
- **Total Entities Extracted**: [Number]
- **Validation Coverage**: [X% high confidence, Y% medium, Z% low]

---

## Central Entity

**Entity**: [Name]
**Type**: [Classification]
**Definition**: [Clear, comprehensive definition]
**Validation**: [High/Medium/Low] — [Evidence]

---

## Entity Classification

### Primary Entities
| Entity | Type | Salience | Validation | Placement |
|--------|------|----------|------------|-----------|
| [entity] | [type] | [score] | [confidence] | [where it should appear] |

### Secondary Entities
| Entity | Type | Salience | Validation | Relationship to Central |
|--------|------|----------|------------|------------------------|
| [entity] | [type] | [score] | [confidence] | [how it relates] |

### Supporting Entities
| Entity | Type | Salience | Validation | Role |
|--------|------|----------|------------|------|
| [entity] | [type] | [score] | [confidence] | [purpose in content] |

---

## Attribute Analysis

### Root Attributes (Cover all of these)
| Attribute | Why It's Essential | Content Requirement |
|-----------|-------------------|---------------------|
| [attribute] | [explanation] | [what to include] |

### Rare Attributes (Cover for differentiation)
| Attribute | Differentiating Value | When to Include |
|-----------|----------------------|-----------------|
| [attribute] | [why it matters] | [conditions] |

### Unique Attributes (Cover for highest relevance)
| Attribute | Unique To | Relevance Boost |
|-----------|-----------|-----------------|
| [attribute] | [specific entity/brand] | [why it helps] |

---

## Entity Relationships (EAV Triples)

| Entity | Attribute | Value |
|--------|-----------|-------|
| [subject] | [predicate] | [object] |

### Key Predicates
[List of verbs/actions extracted — use these in headings and content]

---

## Co-Occurrence Map

### High Priority (Same Sentence/Paragraph)
- [Entity A] + [Entity B] — [Reason]

### Medium Priority (Same Section)
- [Entity A] + [Entity B] — [Reason]

### Document Level
- [Entity A] + [Entity B] — [Reason]

---

## Validation Summary

### High Confidence Entities (Use Freely)
[List with evidence]

### Medium Confidence Entities (Define on First Use)
[List with evidence]

### Low Confidence Entities (Define Comprehensively)
[List with evidence]

---

## Content Recommendations

### Title/H1 Must Include
- [Central Entity]
- [Key modifier/context from query]

### H2 Topics (Based on Secondary Entities)
1. [Suggested H2 based on entity analysis]
2. [Suggested H2 based on entity analysis]
3. [Suggested H2 based on entity analysis]

### Entities to Define (First Mention)
- [Entity]: [Suggested definition approach]

### Relationships to Emphasize
- [Entity A] → [relationship] → [Entity B]: [How to express this]

---

*Analysis generated by Entity Extraction Tool*
```

---

### JSON Output (Technical/Programmatic)

```json
{
  "meta": {
    "tool": "Entity Extraction Tool",
    "version": "1.0",
    "input": "[original query/topic]",
    "generated": "[timestamp]"
  },
  
  "central_entity": {
    "name": "[entity name]",
    "type": "[classification]",
    "definition": "[comprehensive definition]",
    "salience": 1.0,
    "validation": {
      "confidence": "high|medium|low",
      "method": "[SERP|Wikipedia|Inference]",
      "evidence": "[what was found]"
    }
  },
  
  "entities": {
    "primary": [
      {
        "name": "[entity]",
        "type": "[type]",
        "salience": 0.0-1.0,
        "validation_confidence": "high|medium|low",
        "placement": ["H1", "title", "meta", "first_100_words"],
        "relationship_to_central": "[relationship type]"
      }
    ],
    "secondary": [
      {
        "name": "[entity]",
        "type": "[type]",
        "salience": 0.0-1.0,
        "validation_confidence": "high|medium|low",
        "placement": ["H2", "body"],
        "relationship_to_central": "[relationship]"
      }
    ],
    "supporting": [...],
    "contextual": [...]
  },
  
  "attributes": {
    "root": [
      {
        "attribute": "[name]",
        "applies_to": "[entity]",
        "content_requirement": "[what to cover]"
      }
    ],
    "rare": [...],
    "unique": [...]
  },
  
  "eav_triples": [
    {
      "entity": "[subject]",
      "attribute": "[predicate]",
      "value": "[object]"
    }
  ],
  
  "predicates": ["[verb1]", "[verb2]", "[verb3]"],
  
  "co_occurrence": {
    "high": [
      {
        "entities": ["[A]", "[B]"],
        "reason": "[why they co-occur]",
        "placement": "same_sentence"
      }
    ],
    "medium": [...],
    "low": [...]
  },
  
  "validation_summary": {
    "high_confidence": ["[entity1]", "[entity2]"],
    "medium_confidence": ["[entity3]"],
    "low_confidence": ["[entity4]"],
    "needs_definition": ["[entity4]"]
  },
  
  "content_recommendations": {
    "title_must_include": ["[entity1]", "[modifier]"],
    "h2_suggestions": [
      "[Suggested heading 1]",
      "[Suggested heading 2]"
    ],
    "define_on_first_use": [
      {
        "entity": "[name]",
        "suggested_definition": "[approach]"
      }
    ],
    "relationships_to_emphasize": [
      {
        "from": "[entity A]",
        "relationship": "[predicate]",
        "to": "[entity B]",
        "expression": "[how to write this]"
      }
    ]
  },
  
}
```

---

## Execution Instructions

When a user provides a topic or query:

### Step 1: Acknowledge and Begin
```
I'll analyze the entities in "[topic/query]" to help you understand:
- What entities are involved
- How they relate to each other
- How prominent each should be in your content
- Whether search engines recognize them

Let me work through this systematically...
```

### Step 2: Execute Each Phase
1. **Entity Identification** — Extract and list all entities
2. **Central Entity** — Identify and justify the central entity
3. **Classification** — Categorize into Primary/Secondary/Supporting/Contextual
4. **Attribute Analysis** — Identify Root/Rare/Unique attributes
5. **Salience Scoring** — Assign and justify scores
6. **Validation** — Check entity recognition (use web search)
7. **EAV Triples** — Build relationship statements
8. **Co-Occurrence** — Map what should appear together
9. **Recommendations** — Provide actionable content guidance

### Step 3: Output Both Formats
- Present the Markdown output first (human-readable)
- Offer the JSON output (for technical users who want it)

---

## Web Search Requirement

**Entity Validation (Phase 4) requires web search.**

For each Primary and Secondary entity, search to validate:
- Search: `[entity name]` — Look for Knowledge Panel
- Search: `[entity name] Wikipedia` — Check for article
- Note SERP features observed

If web search is unavailable, note in output:
> "Entity validation was performed using inference only. For higher confidence, validate entities manually by searching Google for each one and checking for Knowledge Panel presence."

---

## Example Interaction

**User**: best CRM for small business

**Assistant**: 
I'll analyze the entities in "best CRM for small business" to help you understand what's involved and how to structure content around this topic.

[Proceeds through all phases]

[Outputs complete Markdown analysis]

[Offers JSON version]

---

## Key Concepts Glossary

| Term | Definition |
|------|------------|
| **Entity** | A distinct thing (person, place, product, concept) that has meaning independent of context |
| **Central Entity** | The primary subject of content; everything else relates to it |
| **Salience** | How prominent/important an entity is within content |
| **EAV Triple** | Entity-Attribute-Value statement expressing a relationship |
| **Knowledge Graph** | Google's database of entities and their relationships |
| **Co-occurrence** | When entities consistently appear together |
| **Root Attribute** | A characteristic present in ALL instances of an entity type |
| **Rare Attribute** | A characteristic present in SOME instances, used for differentiation |
| **Unique Attribute** | A characteristic present in only ONE instance, highest relevance |

---

