function waitAndRemove(selector) {
  const el = document.querySelector(selector);
  if (el) {
    el.remove();
    return;
  }

  const observer = new MutationObserver(() => {
    const el = document.querySelector(selector);
    if (el) {
        console.log('removed');
      el.remove();
      observer.disconnect();
    }
  });

  observer.observe(document.body, { childList: true, subtree: true });
}

class GitLabMRHelper {
    constructor() {
        this.init();
    }

    async init() {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.run());
        } else {
            this.run();
        }
    }

    run() {
        console.log("GitLab MR Helper: Run");
        const el = document.querySelector('[data-track-property="nav_user_menu"]');

        if (!el) {
            console.log('GitLab MR Helper: ❌ Не удалось определить текущего пользователя');
            return;
        }
        const curUser = el.href.split('/').at(-1);
        console.log('GitLab MR Helper: пользователь', curUser);
        
        const au = document.querySelector('.author-link');

        if (!au) {
            console.log('GitLab MR Helper: ❌ Не удалось определить автора MR');
            return;
        }
        const author = au.href.split('/').at(-1);
        console.log('GitLab MR Helper: автор', author);

        if (curUser === author) {
            console.log('GitLab MR Helper: Это ваш MR, блок merge остается');
            return;
        }
        
        console.log('GitLab MR Helper: Скрываем блок merge для чужого MR');
        waitAndRemove('[data-testid="mr-widget-content"]');
    }
}

window.GitLabMRHelperInjected = true;
const mrHelper = new GitLabMRHelper();
console.log('🔒 GitLab MR Helper v1.0.0 загружен!', {
    url: window.location.href,
    timestamp: new Date().toISOString()
});
