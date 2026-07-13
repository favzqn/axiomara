import { test, expect } from '@playwright/test'

test.describe('The Skeptic persona', () => {

  test('Set: clicking Execute with no sets selected does not crash', async ({ page }) => {
    await page.goto('/sets')
    const btn = page.getByRole('button', { name: 'Execute' })
    await expect(btn).toBeDisabled()
    await expect(page.getByRole('heading', { name: 'Create Set', exact: true })).toBeVisible()
  })

  test('Set: creating set with empty name is prevented', async ({ page }) => {
    await page.goto('/sets')
    await page.getByPlaceholder('Set name').fill('')
    await page.getByPlaceholder('comma-separated').fill('1, 2')
    await page.getByRole('button', { name: 'Add Set' }).click()
    await expect(page.getByText('Create sets to visualize')).toBeVisible()
  })

  test('Set: creating set with empty elements is prevented', async ({ page }) => {
    await page.goto('/sets')
    await page.getByPlaceholder('Set name').fill('A')
    await page.getByPlaceholder('comma-separated').fill('')
    await page.getByRole('button', { name: 'Add Set' }).click()
    await expect(page.getByText('Create sets to visualize')).toBeVisible()
  })

  test('Set: deleting a set removes it', async ({ page }) => {
    await page.goto('/sets')
    await page.getByPlaceholder('Set name').fill('Temp')
    await page.getByPlaceholder('comma-separated').fill('1, 2')
    await page.getByRole('button', { name: 'Add Set' }).click()
    await expect(page.getByText('Temp').first()).toBeVisible()

    await page.locator('button:has(svg.lucide-trash-2)').first().click()
    await expect(page.getByText('Temp')).not.toBeVisible()
  })

  test('Logic: empty expression does not crash', async ({ page }) => {
    await page.goto('/logic')
    const btn = page.getByRole('button', { name: 'Generate Truth Table' })
    await expect(btn).toBeDisabled()
    await expect(page.getByText('Expression Builder')).toBeVisible()
  })

  test('Logic: invalid expression shows error', async ({ page }) => {
    await page.goto('/logic')
    await page.getByPlaceholder(/P ∧ Q/).fill('!!!')
    await page.waitForTimeout(300)
    await expect(page.getByText(/Unexpected token/i)).toBeVisible()
  })

  test('Logic: paren mismatch shows error', async ({ page }) => {
    await page.goto('/logic')
    await page.getByPlaceholder(/P ∧ Q/).fill('(P∧Q')
    await page.waitForTimeout(300)
    await expect(page.getByText(/Expected closing/i)).toBeVisible()
  })

  test('Boolean: empty expression simplify does not crash', async ({ page }) => {
    await page.goto('/boolean')
    const btn = page.getByRole('button', { name: 'Simplify' })
    await expect(btn).toBeDisabled()
  })

  test('Boolean: garbage input shows error', async ({ page }) => {
    await page.goto('/boolean')
    await page.getByRole('textbox', { name: /A'C/ }).fill('###$$$')
    await page.getByRole('button', { name: 'Simplify' }).click()
    await expect(page.getByText(/Unknown character/i)).toBeVisible()
  })

  test('Boolean: K-Map with no minterms produces simplified 0', async ({ page }) => {
    await page.goto('/boolean')
    await page.getByRole('button', { name: 'Generate K-Map' }).click()
    await expect(page.getByText('Simplified:')).toBeVisible()
    await expect(page.locator('.font-mono.text-sm.font-semibold.text-foreground')).toContainText('0')
  })

  test('navigation: visiting nonexistent route redirects to home', async ({ page }) => {
    await page.goto('/nonexistent')
    await expect(page).toHaveURL(/\/$/)
    await expect(page.getByRole('heading', { name: 'Axiomara', exact: true })).toBeVisible()
  })

  test('Set: selecting complement without universal set does not crash', async ({ page }) => {
    await page.goto('/sets')
    await page.getByPlaceholder('Set name').fill('A')
    await page.getByPlaceholder('comma-separated').fill('1, 2')
    await page.getByRole('button', { name: 'Add Set' }).click()

    await page.locator('select').selectOption('complement')
    await page.getByRole('button', { name: 'A', exact: true }).click()
    await page.getByRole('button', { name: 'Execute' }).click()
    await expect(page.getByRole('button', { name: 'Execute' })).toBeVisible()
  })
})
