import { test, expect } from '@playwright/test'

test.describe('The Beginner persona', () => {

  test('lands on home page and sees module cards', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByRole('heading', { name: 'Axiomara' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Set Theory' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Logic' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Boolean Algebra' })).toBeVisible()
  })

  test('navigates to Set Theory and sees theory accordion', async ({ page }) => {
    await page.goto('/sets')
    await expect(page.getByRole('heading', { name: 'Set Theory' })).toBeVisible()
    await expect(page.getByRole('button', { name: 'What is a Set?' })).toBeVisible()
  })

  test('reads theory: opens "What is a Set?" and sees analogy', async ({ page }) => {
    await page.goto('/sets')
    await page.getByRole('button', { name: 'What is a Set?' }).click()
    await expect(page.getByText('Think of it this way')).toBeVisible()
    await expect(page.getByText('bag')).toBeVisible()
  })

  test('reads theory: opens multiple topics without crash', async ({ page }) => {
    await page.goto('/sets')
    await page.getByRole('button', { name: 'What is a Set?' }).click()
    await expect(page.getByText('Think of it this way')).toBeVisible()

    await page.getByRole('button', { name: 'Subsets' }).click()
    await expect(page.getByText('lunchbox')).toBeVisible()

    await page.getByRole('button', { name: /Union/ }).click()
    await expect(page.getByText('playlists')).toBeVisible()
  })

  test('creates first set after reading theory', async ({ page }) => {
    await page.goto('/sets')
    await page.getByPlaceholder('Set name').fill('A')
    await page.getByPlaceholder('comma-separated').fill('1, 2, 3')
    await page.getByRole('button', { name: 'Add Set' }).click()
    await expect(page.getByText('{1, 2, 3}')).toBeVisible()
  })

  test('creates two sets and performs union', async ({ page }) => {
    await page.goto('/sets')
    await page.getByPlaceholder('Set name').fill('A')
    await page.getByPlaceholder('comma-separated').fill('1, 2, 3')
    await page.getByRole('button', { name: 'Add Set' }).click()

    await page.getByPlaceholder('Set name').fill('B')
    await page.getByPlaceholder('comma-separated').fill('3, 4, 5')
    await page.getByRole('button', { name: 'Add Set' }).click()

    await page.locator('select').selectOption('union')
    await page.getByRole('button', { name: 'A', exact: true }).click()
    await page.getByRole('button', { name: 'B', exact: true }).click()
    await page.getByRole('button', { name: 'Execute' }).click()

    await expect(page.getByText('Results', { exact: false })).toBeVisible()
  })
})
