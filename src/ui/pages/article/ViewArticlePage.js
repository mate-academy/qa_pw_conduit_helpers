import { test, expect } from '@playwright/test';

export class ViewArticlePage {
  constructor(page) {
    this.page = page;
    this.articleTitleHeader = page.getByRole('heading');
    this.editArticleButton = page.getByRole('link', 
      { name: 'Edit Article'}).first();
    this.errorMessage = page.getByRole('list').nth(1);
    this.newArticleText = page.locator('.article-content p');
    this.assertTags = page.locator('.article-content li');
    this.deleteArticleButton = page.getByRole('button', 
      { name: ' Delete Article'}).first();
  }

  async deleteArticle() {
  await test.step(`Delete the article`, async () => {
    this.page.once('dialog', (dialog) => dialog.accept());
    await this.deleteArticleButton.click();
  });
}

  async assertArticleTitleIsVisible(title) {
    await test.step(`Assert the article has correct title'`, async () => {
      await expect(this.articleTitleHeader).toContainText(title);
    });
  }

  async assertArticleTextIsVisible(text) {
    await test.step(`Assert the article has correct text'`, async () => {
      await expect(this.page.getByText(text)).toBeVisible();
    });
  }
  
  async assertTagsIsVisisble(tags) {
    await test.step('assert tags on the page', async () => {
      await expect(this.assertTags.getByText(tags)).toBeVisible();
    })
  }

    async assertTagsAreHidden() {
    await test.step('assert tags on the page are hidden', async () => {
      await expect(this.assertTags).toBeHidden();
    })
  }

  async clickEditArticleButton() {
    await test.step('Click edit article button', async () => {
      await this.editArticleButton.click();
    })
  }


}
