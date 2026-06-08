const projectList = document.querySelector("#project-list");
const githubReposUrl = "https://api.github.com/users/chenpaul2005/repos?sort=updated&per_page=100";

function formatDate(dateText) {
    return new Intl.DateTimeFormat("zh-TW", {
        year: "numeric",
        month: "long",
        day: "numeric",
    }).format(new Date(dateText));
}

function createProjectCard(repo) {
    const card = document.createElement("article");
    card.className = "project-card";

    const title = document.createElement("h3");
    const link = document.createElement("a");
    link.href = repo.html_url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = repo.name;
    title.append(link);

    const description = document.createElement("p");
    description.textContent = repo.description || "這個專案目前沒有填寫描述。";

    const meta = document.createElement("div");
    meta.className = "project-meta";

    if (repo.language) {
        const language = document.createElement("span");
        language.textContent = repo.language;
        meta.append(language);
    }

    const updated = document.createElement("span");
    updated.textContent = `更新：${formatDate(repo.updated_at)}`;
    meta.append(updated);

    card.append(title, description, meta);
    return card;
}

async function loadGithubProjects() {
    try {
        const response = await fetch(githubReposUrl);

        if (!response.ok) {
            throw new Error("GitHub API request failed");
        }

        const repos = await response.json();

        projectList.replaceChildren();

        if (repos.length === 0) {
            projectList.innerHTML = `
                <article class="project-card">
                    <h3>目前沒有公開專案</h3>
                    <p>GitHub 上暫時沒有可以顯示的公開 repository。</p>
                </article>
            `;
            return;
        }

        repos.forEach((repo) => {
            projectList.append(createProjectCard(repo));
        });
    } catch (error) {
        projectList.innerHTML = `
            <article class="project-card project-card--error">
                <h3>專案載入失敗</h3>
                <p>目前無法取得 GitHub 專案，請稍後再試。</p>
            </article>
        `;
    }
}

loadGithubProjects();
