# Makefile for Pac-Man Game

# Default port
PORT ?= 8000

.PHONY: run serve open

# Start a local server
serve:
	python3 -m http.server $(PORT)

# Open the game in the default browser (after running 'make serve' in another terminal)
open:
	open http://localhost:$(PORT)

# Run both: start server and open browser (server must be started in a separate terminal for interactive use)
run: serve 