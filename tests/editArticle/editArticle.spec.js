import { expect, test } from '@playwright/test';

import {
  TITLE_CANNOT_BE_EMPTY,
  DESCRIPTION_CANNOT_BE_EMPTY,
  TEXT_CANNOT_BE_EMPTY,
} from '../../src/ui/constants/articleErrorMessages';

import { generateNewUserData } from '../../src/common/testData/generateNewUserData';
import { generateNewArticleData } from '../../src/common/testData/generateNewArticleData';

import { signUpUser } from '../../src/ui/actions/auth/signUpUser';
import { createNewArticle } from '../../src/ui/actions/article/createNewArticle';

import { ViewArticlePage } from '../../src/ui/pages/article/ViewArticlePage';
import { EditArticlePage } from '../../src/ui/pages/article/editArticlePage';

let viewArticlePage;
let editArticlePage;
let article;

test.beforeEach(async ({ page }) => {
  viewArticlePage = new ViewArticlePage(page);
  editArticlePage = new EditArticlePage(page);

  article = generateNewArticleData();

  const user = generateNewUserData();

  await signUpUser(page, user);
  await createNewArticle(page, article);
});

test('Edit the article title', async ({ page }) => {
  const updatedArticle = generateNewArticleData();

  await test.step('Open the article editing page', async () => {
    await viewArticlePage.clickEditArticleLink();
  });

  await test.step('Update the article title', async () => {
    await editArticlePage.fillTitleField(updatedArticle.title);
  });

  await expect(editArticlePage.titleField).toHaveValue(updatedArticle.title);

  await test.step('Save the updated article', async () => {
    await editArticlePage.clickUpdateArticleButton();
  });

  await page.reload();

  await test.step('Verify the updated article title', async () => {
    await viewArticlePage.assertArticleTitleIsVisible(updatedArticle.title);
  });
});

test('Edit the article description', async ({ page }) => {
  const updatedArticle = generateNewArticleData();

  await test.step('Open the article editing page', async () => {
    await viewArticlePage.clickEditArticleLink();
  });

  await test.step('Update the article description', async () => {
    await editArticlePage.fillDescriptionField(updatedArticle.description);
  });

  await expect(editArticlePage.descriptionField).toHaveValue(
    updatedArticle.description,
  );

  await test.step('Save the updated article', async () => {
    await editArticlePage.clickUpdateArticleButton();
  });

  await page.reload();

  await test.step('Open the article editing page again', async () => {
    await viewArticlePage.clickEditArticleLink();
  });

  await expect(editArticlePage.descriptionField).toHaveValue(
    updatedArticle.description,
  );
});

test('Edit the article text', async ({ page }) => {
  const updatedArticle = generateNewArticleData();

  await test.step('Open the article editing page', async () => {
    await viewArticlePage.clickEditArticleLink();
  });

  await test.step('Update the article text', async () => {
    await editArticlePage.fillTextField(updatedArticle.text);
  });

  await expect(editArticlePage.textField).toHaveValue(updatedArticle.text);

  await test.step('Save the updated article', async () => {
    await editArticlePage.clickUpdateArticleButton();
  });

  await page.reload();

  await test.step('Verify the updated article text', async () => {
    await viewArticlePage.assertArticleTextIsVisible(updatedArticle.text);
  });
});
test('Save an unchanged article', async ({ page }) => {
  await test.step('Open the article editing page', async () => {
    await viewArticlePage.clickEditArticleLink();
  });

  await test.step('Save the article without making changes', async () => {
    await editArticlePage.clickUpdateArticleButton();
  });

  await page.reload();

  await test.step('Verify the article title remains unchanged', async () => {
    await viewArticlePage.assertArticleTitleIsVisible(article.title);
  });

  await test.step('Verify the article text remains unchanged', async () => {
    await viewArticlePage.assertArticleTextIsVisible(article.text);
  });
});

test('Add a tag to an article without tags', async ({ page }) => {
  const newTag = generateNewArticleData(1).tags[0];

  await test.step('Open the article editing page', async () => {
    await viewArticlePage.clickEditArticleLink();
  });

  await test.step('Add a new tag to the article', async () => {
    await editArticlePage.addTag(newTag);
  });

  await test.step('Save the updated article', async () => {
    await editArticlePage.clickUpdateArticleButton();
  });

  await page.reload();

  await test.step('Open the article editing page again', async () => {
    await viewArticlePage.clickEditArticleLink();
  });

  await expect(page.getByText(newTag, { exact: true })).toBeVisible();
});

test('Remove the article title', async () => {
  await test.step('Open the article editing page', async () => {
    await viewArticlePage.clickEditArticleLink();
  });

  await test.step('Clear the article title', async () => {
    await editArticlePage.fillTitleField('');
  });

  await test.step('Try to save the article with an empty title', async () => {
    await editArticlePage.updateArticleButton.click();
  });

  await test.step('Verify the title validation error', async () => {
    await editArticlePage.assertErrorMessageContainsText(TITLE_CANNOT_BE_EMPTY);
  });
});

test('Remove the article description', async () => {
  await test.step('Open the article editing page', async () => {
    await viewArticlePage.clickEditArticleLink();
  });

  await test.step('Clear the article description', async () => {
    await editArticlePage.fillDescriptionField('');
  });

  await test.step('Try to save the article with an empty descrip', async () => {
    await editArticlePage.updateArticleButton.click();
  });

  await test.step('Verify the description validation error', async () => {
    await editArticlePage.assertErrorMessageContainsText(
      DESCRIPTION_CANNOT_BE_EMPTY,
    );
  });
});

test('Remove the article text', async () => {
  await test.step('Open the article editing page', async () => {
    await viewArticlePage.clickEditArticleLink();
  });

  await test.step('Clear the article text', async () => {
    await editArticlePage.fillTextField('');
  });

  await test.step('Try to save the article with an empty text', async () => {
    await editArticlePage.updateArticleButton.click();
  });

  await test.step('Verify the text validation error', async () => {
    await editArticlePage.assertErrorMessageContainsText(TEXT_CANNOT_BE_EMPTY);
  });
});

test.describe('Edit article with tags', () => {
  test.beforeEach(async ({ page }) => {
    viewArticlePage = new ViewArticlePage(page);
    editArticlePage = new EditArticlePage(page);

    article = generateNewArticleData(1);

    const user = generateNewUserData();

    await signUpUser(page, user);
    await createNewArticle(page, article);
  });

  test('Add a tag to an article with tags', async ({ page }) => {
    const newTag = generateNewArticleData(1).tags[0];

    await test.step('Open the article editing page', async () => {
      await viewArticlePage.clickEditArticleLink();
    });

    await test.step('Add another tag to the article', async () => {
      await editArticlePage.addTag(newTag);
    });

    await test.step('Save the updated article', async () => {
      await editArticlePage.clickUpdateArticleButton();
    });

    await page.reload();

    await test.step('Open the article editing page again', async () => {
      await viewArticlePage.clickEditArticleLink();
    });

    await expect(
      page.getByText(article.tags[0], { exact: true }),
    ).toBeVisible();

    await expect(page.getByText(newTag, { exact: true })).toBeVisible();
  });

  test('Remove a tag from an article', async ({ page }) => {
    await test.step('Open the article editing page', async () => {
      await viewArticlePage.clickEditArticleLink();
    });

    await test.step('Remove the article tag', async () => {
      await editArticlePage.removeTag();
    });

    await test.step('Save the updated article', async () => {
      await editArticlePage.clickUpdateArticleButton();
    });

    await page.reload();

    await test.step('Open the article editing page again', async () => {
      await viewArticlePage.clickEditArticleLink();
    });

    await expect(editArticlePage.removeTagButton).toHaveCount(0);
  });
});
