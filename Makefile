DC = docker compose -f docker-compose.prod.yml --env-file .env.prod

.PHONY: update logs ps

# Sur le VPS : récupère main, reconstruit les images et relance (migrations incluses).
update:
	git pull --ff-only
	$(DC) up -d --build
	docker image prune -f

logs:
	$(DC) logs -f app

ps:
	$(DC) ps
