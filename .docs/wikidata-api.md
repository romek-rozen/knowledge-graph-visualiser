Wikidata udostępnia kilka sposobów dostępu do danych przez API, w praktyce używa się głównie dwóch: klasycznego API MediaWiki (Action API dla Wikibase) oraz endpointu SPARQL (Wikidata Query Service). [wikidata](https://www.wikidata.org/wiki/Wikidata:Data_access)

## Podstawowy endpoint API Wikidata

Główne API działa pod adresem:  
`https://www.wikidata.org/w/api.php` [mediawiki](https://www.mediawiki.org/wiki/Wikibase/API)

Najważniejsze parametry ogólne:

- `action` – określa, co API ma zrobić (np. `wbgetentities`, `wbsearchentities`, `wbgetclaims`). [openpublicapis](https://openpublicapis.com/api/wikidata)
- `format=json` – zalecany format odpowiedzi (JSON). [openpublicapis](https://openpublicapis.com/api/wikidata)

Przykład bardzo prostego zapytania GET o element powiązany ze stroną „Berlin” w enwiki (opis po angielsku): [mediawiki](https://www.mediawiki.org/wiki/Wikibase/API)
`https://www.wikidata.org/w/api.php?action=wbgetentities&sites=enwiki&titles=Berlin&props=descriptions&languages=en&format=json`

## Typowe operacje (Action API / Wikibase)

Najczęściej wykorzystywane moduły:

- Szukanie encji tekstem:  
  `action=wbsearchentities`  
  Parametry: `search` (tekst), `language` (język wyników). [publicapi](https://publicapi.dev/wikidata-api)
- Pobranie pełnej encji po ID (np. Q42):  
  `action=wbgetentities&ids=Q42` (+ `languages`, `props`, `format=json`). [publicapi](https://publicapi.dev/wikidata-api)
- Pobranie claimów (oświadczeń) encji:  
  `action=wbgetclaims&entity=Q42&property=P31` itd. [publicapi](https://publicapi.dev/wikidata-api)

Przykłady:

- Szukanie „Albert Einstein”:  
  `GET https://www.wikidata.org/w/api.php?action=wbsearchentities&search=Albert%20Einstein&language=en&format=json` [publicapi](https://publicapi.dev/wikidata-api)
- Pobranie danych encji Q937:  
  `GET https://www.wikidata.org/w/api.php?action=wbgetentities&ids=Q937&languages=en&format=json` [publicapi](https://publicapi.dev/wikidata-api)

API pozwala też tworzyć i edytować elementy (np. `wbeditentity`, `wbcreateclaim`), ale wymaga to logowania i tokena CSRF (`action=query&meta=tokens`). [openpublicapis](https://openpublicapis.com/api/wikidata)

## REST API Wikibase

Nowszy interfejs REST ma bazowy URL:  
`https://www.wikidata.org/w/rest.php/wikibase/v1` [wikidata](https://www.wikidata.org/wiki/Wikidata:REST_API)

- Jest projektowany jako docelowy zamiennik wielu funkcji Action API dla samego Wikibase/Wikidata. [wikidata](https://www.wikidata.org/wiki/Wikidata:Data_access)
- Szczegóły endpointów i schematów są opisane w dokumentacji OpenAPI/Swagger dostępnej z tej strony. [wikidata](https://www.wikidata.org/wiki/Wikidata:REST_API)

## SPARQL – Wikidata Query Service

Do złożonych zapytań (filtry, warunki, złączenia) służy SPARQL endpoint:  
`https://query.wikidata.org/sparql` [wikidata](https://www.wikidata.org/wiki/Wikidata:Data_access)

- Obsługuje zapytania `GET` i `POST` z parametrem `query` zawierającym zapytanie SPARQL. [wikidata](https://www.wikidata.org/wiki/Wikidata:Data_access)
- Służy do pobierania **dużych** zestawów wyników i analiz, a nie do edycji. [wikidata](https://www.wikidata.org/wiki/Wikidata:Data_access)

## Kiedy użyć czego

- **Action API / REST API**: gdy chcesz pobrać lub edytować konkretne encje, ich etykiety, opisy, clai­my, historię, w małych paczkach (do ok. 50 encji na żądanie). [openpublicapis](https://openpublicapis.com/api/wikidata)
- **SPARQL (Query Service)**: gdy potrzebujesz zapytań typu „wszystkie miasta w Polsce powyżej 100 000 mieszkańców” itd. [wikidata](https://www.wikidata.org/wiki/Wikidata:Data_access)

Jeśli napiszesz, w jakim języku programujesz (np. Python, JS) i co dokładnie chcesz robić (szukanie, pobieranie, edycja, analizy), mogę podać gotowe przykłady kodu i konkretnych URL-i.