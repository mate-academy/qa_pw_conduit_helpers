import { expect, test } from '@playwright/test';

export class CreateArticlePage {
  constructor(page) {
    this.page = page;
    this.titleField = page.getByPlaceholder('Article Title');
    this.descriptionField = page.getByPlaceholder(`What's this article about?`);
    this.textField = page.getByPlaceholder('Write your article (in markdown)');
    this.tagsField = page.getByPlaceholder('Enter tags');
    this.publishArticleButton = page.getByRole('button', {
      name: 'Publish Article',
    });
    this.updateArticleButton = page.getByRole('button', {
      name: 'Update',
    });
    this.errorMessage = page.getByRole('list').nth(1);
    this.deleteTagButton = page.locator('.tag-pill i');
  }

  async fillTitleField(title) {
    await test.step(`Fill the 'Title' field`, async () => {
      await this.titleField.fill(title);
    });
  }

  async assertClearedTitleField(error) {
    await test.step('Remove an article title for the existing article',
      async () => {
        await this.titleField.clear();
        await this.updateArticleButton.click();
        await expect(this.errorMessage).toContainText(error);
      }
    )
  }

  async fillDescriptionField(description) {
    await test.step(`Fill the 'Description' field`, async () => {
      await this.descriptionField.fill(description);
    });
  }

    async assertClearedDescriptionField(error) {
    await test.step('Remove an article description for the existing article',
      async () => {
        await this.descriptionField.clear();
        await this.updateArticleButton.click();
        await expect(this.errorMessage).toContainText(error);
      }
    )
  }

  async fillTextField(text) {
    await test.step(`Fill the 'Text' field`, async () => {
      await this.textField.fill(text);
    });
  }

      async assertClearedTextField(error) {
    await test.step('Remove an article text for the existing article',
      async () => {
        await this.textField.clear();
        await this.updateArticleButton.click();
        await expect(this.errorMessage).toContainText(error);
      }
    )
  }

  async clickPublishArticleButton() {
    await test.step(`Click the 'Publish Article' button`, async () => {
      await this.publishArticleButton.click();
    });
  }

  async assertErrorMessageContainsText(messageText) {
    await test.step(`Assert the '${messageText}' error is shown`, async () => {
      await expect(this.errorMessage).toContainText(messageText);
    });
  }

  async fillTagsField(tags) {
    await test.step('Assert tags if case needs', async () => {
      for (const ass of tags){
        await this.tagsField.fill(ass);
        await this.page.keyboard.press('Enter');
      }
    });
}

  async removeArticleTag() {
    await test.step('Remove an article tag for the existing article with tag',
      async () => {
        await this.deleteTagButton.click();
      }
    )
  }


  async editTitleField(oldTitle, newTitle) {
    await test.step('Edit article title', async () => {
      await expect(this.titleField).toHaveValue(oldTitle);
      await this.titleField.fill(newTitle);
    })
  }

    async editDescriptionField(oldDesc, newDesc) {
    await test.step('Edit article description', async () => {
      await expect(this.descriptionField).toHaveValue(oldDesc);
      await this.descriptionField.fill(newDesc);
    })
  }

     async editTextField(oldText, newText) {
    await test.step('Edit article text', async () => {
      await expect(this.textField).toHaveValue(oldText);
      await this.textField.fill(newText);
    })
  }

  async clickUpdateArticleButton() {
    await test.step('Click update article button after an update', async () => {
      await this.updateArticleButton.click();
    })
  }

      async assertDescriptionFieldValue(text) {
    await test.step(`Assert the article description has correct text'`
      , async () => {
      await expect(this.descriptionField).toHaveValue(text);
    });
  }

}