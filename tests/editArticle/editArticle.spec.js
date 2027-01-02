import { expect, test } from '@playwright/test';
import { TEXT_CANNOT_BE_EMPTY } from '../../src/ui/constants/articleErrorMessages';
import { DESCRIPTION_CANNOT_BE_EMPTY } from '../../src/ui/constants/articleErrorMessages';

import { TITLE_CANNOT_BE_EMPTY } from '../../src/ui/constants/articleErrorMessages';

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

  await viewArticlePage.clickEditArticleLink();

  await editArticlePage.fillTitleField(updatedArticle.title);

  await expect(editArticlePage.titleField).toHaveValue(updatedArticle.title);

  await editArticlePage.clickUpdateArticleButton();

  await page.reload();

  await viewArticlePage.assertArticleTitleIsVisible(updatedArticle.title);
});

test('Edit the article description', async ({ page }) => {
  const updatedArticle = generateNewArticleData();

  await viewArticlePage.clickEditArticleLink();

  await editArticlePage.fillDescriptionField(updatedArticle.description);

  await expect(editArticlePage.descriptionField).toHaveValue(
    updatedArticle.description,
  );

  await editArticlePage.clickUpdateArticleButton();

  await page.reload();

  await viewArticlePage.clickEditArticleLink();

  await expect(editArticlePage.descriptionField).toHaveValue(
    updatedArticle.description,
  );
});

test('Edit the article text', async ({ page }) => {
  const updatedArticle = generateNewArticleData();

  await viewArticlePage.clickEditArticleLink();

  await editArticlePage.fillTextField(updatedArticle.text);

  await expect(editArticlePage.textField).toHaveValue(updatedArticle.text);

  await editArticlePage.clickUpdateArticleButton();

  await page.reload();

  await viewArticlePage.assertArticleTextIsVisible(updatedArticle.text);
});

test('Add a tag to an article without tags', async ({ page }) => {
  const newTag = generateNewArticleData(1).tags[0];

  await viewArticlePage.clickEditArticleLink();

  await editArticlePage.addTag(newTag);

  await editArticlePage.clickUpdateArticleButton();

  await page.reload();

  await viewArticlePage.clickEditArticleLink();

  await expect(page.getByText(newTag, { exact: true })).toBeVisible();
});

test('Remove the article title', async () => {
  await viewArticlePage.clickEditArticleLink();

  await editArticlePage.fillTitleField('');

  await editArticlePage.updateArticleButton.click();

  await editArticlePage.assertErrorMessageContainsText(TITLE_CANNOT_BE_EMPTY);
});
test('Remove the article description', async () => {
  await viewArticlePage.clickEditArticleLink();

  await editArticlePage.fillDescriptionField('');

  await editArticlePage.updateArticleButton.click();

  await editArticlePage.assertErrorMessageContainsText(
    DESCRIPTION_CANNOT_BE_EMPTY,
  );
});
test('Remove the article text', async () => {
  await viewArticlePage.clickEditArticleLink();

  await editArticlePage.fillTextField('');

  await editArticlePage.updateArticleButton.click();

  await editArticlePage.assertErrorMessageContainsText(TEXT_CANNOT_BE_EMPTY);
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

    await viewArticlePage.clickEditArticleLink();

    await editArticlePage.addTag(newTag);

    await editArticlePage.clickUpdateArticleButton();

    await page.reload();

    await viewArticlePage.clickEditArticleLink();

    await expect(
      page.getByText(article.tags[0], { exact: true }),
    ).toBeVisible();

    await expect(page.getByText(newTag, { exact: true })).toBeVisible();
  });

  test('Remove a tag from an article', async ({ page }) => {
    await viewArticlePage.clickEditArticleLink();

    await editArticlePage.removeTag();

    await editArticlePage.clickUpdateArticleButton();

    await page.reload();

    await viewArticlePage.clickEditArticleLink();

    await expect(editArticlePage.removeTagButton).toHaveCount(0);
  });
});
