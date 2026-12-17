.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara1329 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara1329 demo

grafico:
	./bin/ara1329 grafico > assets/grafico.svg

serve:
	./bin/ara1329 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara1329 grafico > /tmp/ara1329-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1329-grafico-check.svg
	./bin/ara1329 demo > /dev/null
	./bin/ara1329 demo --lang pt > /dev/null
	./bin/ara1329 demo --lang es > /dev/null
	./bin/ara1329 plan exemplo/projeto.json > /dev/null

clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
