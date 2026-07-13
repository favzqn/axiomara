import { test, expect } from '@playwright/test'

test.describe('The Power User persona', () => {

  test('creates set with single element', async ({ page }) => {
    await page.goto('/sets')
    await page.getByPlaceholder('Set name').fill('X')
    await page.getByPlaceholder('comma-separated').fill('42')
    await page.getByRole('button', { name: 'Add Set' }).click()
    await expect(page.getByText('{42}')).toBeVisible()
  })

  test('creates set with duplicate elements — deduplicates', async ({ page }) => {
    await page.goto('/sets')
    await page.getByPlaceholder('Set name').fill('D')
    await page.getByPlaceholder('comma-separated').fill('1, 1, 2, 2, 3')
    await page.getByRole('button', { name: 'Add Set' }).click()
    await expect(page.getByText('{1, 2, 3}')).toBeVisible()
  })

  test('creates set with string elements', async ({ page }) => {
    await page.goto('/sets')
    await page.getByPlaceholder('Set name').fill('Colors')
    await page.getByPlaceholder('comma-separated').fill('red, blue, green')
    await page.getByRole('button', { name: 'Add Set' }).click()
    await expect(page.getByText('{red, blue, green}')).toBeVisible()
  })

  test('performs all set operations: union, intersection, difference', async ({ page }) => {
    await page.goto('/sets')
    await page.getByPlaceholder('Set name').fill('A')
    await page.getByPlaceholder('comma-separated').fill('1, 2, 3')
    await page.getByRole('button', { name: 'Add Set' }).click()

    await page.getByPlaceholder('Set name').fill('B')
    await page.getByPlaceholder('comma-separated').fill('2, 3, 4')
    await page.getByRole('button', { name: 'Add Set' }).click()

    // Union
    await page.locator('select').selectOption('union')
    await page.getByRole('button', { name: 'A', exact: true }).click()
    await page.getByRole('button', { name: 'B', exact: true }).click()
    await page.getByRole('button', { name: 'Execute' }).click()
    await expect(page.locator('.text-xs.text-muted-foreground.uppercase').filter({ hasText: 'union' })).toBeVisible()

    // Intersection
    await page.locator('select').selectOption('intersection')
    await page.getByRole('button', { name: 'A', exact: true }).click()
    await page.getByRole('button', { name: 'B', exact: true }).click()
    await page.getByRole('button', { name: 'Execute' }).click()

    // Difference
    await page.locator('select').selectOption('difference')
    await page.getByRole('button', { name: 'A', exact: true }).click()
    await page.getByRole('button', { name: 'B', exact: true }).click()
    await page.getByRole('button', { name: 'Execute' }).click()
  })

  test('Logic: types complex expression directly', async ({ page }) => {
    await page.goto('/logic')
    await page.getByPlaceholder(/P ∧ Q/).fill('(P∧Q)→R')
    await page.waitForTimeout(300)
    await page.getByRole('button', { name: 'Generate Truth Table' }).click()
    await expect(page.getByText('Rows: 8')).toBeVisible()
  })

  test('Logic: generates truth table for tautology P ∨ ¬P', async ({ page }) => {
    await page.goto('/logic')
    await page.getByPlaceholder(/P ∧ Q/).fill('P∨¬P')
    await page.waitForTimeout(300)
    await page.getByRole('button', { name: 'Generate Truth Table' }).click()
    await expect(page.getByText('True: 2')).toBeVisible()
    await expect(page.getByText('False: 0')).toBeVisible()
  })

  test('Logic: generates truth table for contradiction P ∧ ¬P', async ({ page }) => {
    await page.goto('/logic')
    await page.getByPlaceholder(/P ∧ Q/).fill('P∧¬P')
    await page.waitForTimeout(300)
    await page.getByRole('button', { name: 'Generate Truth Table' }).click()
    await expect(page.getByText('True: 0')).toBeVisible()
    await expect(page.getByText('False: 2')).toBeVisible()
  })

  test('Logic: toggles evaluation variables and sees step changes', async ({ page }) => {
    await page.goto('/logic')
    await page.getByPlaceholder(/P ∧ Q/).fill('P∧Q')
    await page.waitForTimeout(300)
    await page.getByRole('button', { name: 'Generate Truth Table' }).click()

    const pButton = page.getByRole('button', { name: /P =/ })
    await pButton.click()
    await expect(pButton).toContainText('T')

    const qButton = page.getByRole('button', { name: /Q =/ })
    await qButton.click()
    await expect(qButton).toContainText('T')

    await expect(page.getByText('TRUE', { exact: true })).toBeVisible()
  })

  test('Boolean: sets 4 variables and toggles minterms', async ({ page }) => {
    await page.goto('/boolean')
    await page.getByRole('button', { name: '4', exact: true }).click()
    await expect(page.getByRole('button', { name: 'm15' })).toBeVisible()

    await page.getByRole('button', { name: 'm0', exact: true }).click()
    await page.getByRole('button', { name: 'm5', exact: true }).click()
    await page.getByRole('button', { name: 'm10', exact: true }).click()
    await page.getByRole('button', { name: 'm15', exact: true }).click()

    await page.getByRole('button', { name: 'Generate K-Map' }).click()
    await expect(page.getByText('Simplified:')).toBeVisible()
  })

  test('Boolean: type expression and simplify', async ({ page }) => {
    await page.goto('/boolean')
    await page.getByRole('textbox', { name: /A'C/ }).fill("A'B + AB")
    await page.getByRole('button', { name: 'Simplify' }).click()
    await expect(page.getByText('Simplification Steps')).toBeVisible()
    await expect(page.getByText('Original expression')).toBeVisible()
  })
})
