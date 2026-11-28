.PHONY: 
	dev git  

dev:  
	pnpm run dev  

git:  
	@bash ./scripts/git-commit.sh 