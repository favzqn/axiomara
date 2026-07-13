import { test, expect } from '@playwright/test'

test.describe('The Student persona', () => {

  test('Set theory: learns union, then verifies with simulator', async ({ page }) => {
    await page.goto('/sets')

    await page.getByRole('button', { name: /Union/ }).click()
    await expect(page.getByText('Merge them together')).toBeVisible()
    await expect(page.getByText('playlists')).toBeVisible()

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

    await expect(page.getByText('Results', { exact: false }).first()).toBeVisible()
  })

  test('Set theory: learns intersection, verifies with simulator', async ({ page }) => {
    await page.goto('/sets')

    await page.getByRole('button', { name: /Intersection/ }).click()
    await expect(page.getByText('overlap', { exact: false }).first()).toBeVisible()

    await page.getByPlaceholder('Set name').fill('A')
    await page.getByPlaceholder('comma-separated').fill('1, 2, 3')
    await page.getByRole('button', { name: 'Add Set' }).click()

    await page.getByPlaceholder('Set name').fill('B')
    await page.getByPlaceholder('comma-separated').fill('2, 3, 4')
    await page.getByRole('button', { name: 'Add Set' }).click()

    await page.locator('select').selectOption('intersection')
    await page.getByRole('button', { name: 'A', exact: true }).click()
    await page.getByRole('button', { name: 'B', exact: true }).click()
    await page.getByRole('button', { name: 'Execute' }).click()

    await expect(page.getByText('Results', { exact: false }).first()).toBeVisible()
  })

  test('Logic: learns AND truth table, builds same example', async ({ page }) => {
    await page.goto('/logic')

    await page.getByRole('button', { name: /Conjunction/ }).click()
    await expect(page.getByText('two locks')).toBeVisible()

    await page.getByPlaceholder(/P ∧ Q/).fill('P∧Q')
    await page.waitForTimeout(300)
    await page.getByRole('button', { name: 'Generate Truth Table' }).click()

    await expect(page.getByText('True: 1')).toBeVisible()
    await expect(page.getByText('False: 3')).toBeVisible()
  })

  test('Logic: learns implication, builds P→Q and verifies truth table', async ({ page }) => {
    await page.goto('/logic')

    await page.getByRole('button', { name: /Implication/ }).click()
    await expect(page.getByText('broken', { exact: false }).first()).toBeVisible()

    await page.getByPlaceholder(/P ∧ Q/).fill('P→Q')
    await page.waitForTimeout(300)
    await page.getByRole('button', { name: 'Generate Truth Table' }).click()

    await expect(page.getByText('True: 3')).toBeVisible()
    await expect(page.getByText('False: 1')).toBeVisible()
  })

  test("Logic: learns De Morgan's, tests ¬(P∧Q) truth table", async ({ page }) => {
    await page.goto('/logic')

    await page.getByPlaceholder(/P ∧ Q/).fill('¬(P∧Q)')
    await page.waitForTimeout(300)
    await page.getByRole('button', { name: 'Generate Truth Table' }).click()

    await expect(page.getByText('Rows: 4')).toBeVisible()
    await expect(page.getByText('True: 3')).toBeVisible()
  })

  test('Boolean: learns K-Map, creates one and sees groups', async ({ page }) => {
    await page.goto('/boolean')

    await page.getByRole('button', { name: /Karnaugh/ }).click()
    await expect(page.getByText('visual puzzle')).toBeVisible()

    await page.getByRole('button', { name: 'm1', exact: true }).click()
    await page.getByRole('button', { name: 'm3', exact: true }).click()
    await page.getByRole('button', { name: 'm5', exact: true }).click()
    await page.getByRole('button', { name: 'm7', exact: true }).click()
    await page.getByRole('button', { name: 'Generate K-Map' }).click()

    await expect(page.getByText('Simplified:')).toBeVisible()
  })

  test("Boolean: learns De Morgan's in theory, applies it", async ({ page }) => {
    await page.goto('/boolean')

    await page.getByRole('button', { name: /De Morgan/ }).click()
    await expect(page.getByText('Negation distributes')).toBeVisible()

    await page.getByRole('textbox', { name: /A'C/ }).fill("A'B'")
    await page.getByRole('button', { name: 'Simplify' }).click()

    await expect(page.getByText('Original expression')).toBeVisible()
  })

  test('set theory: power set theory matches generator output', async ({ page }) => {
    await page.goto('/sets')

    await page.getByRole('button', { name: /Power Set/ }).click()
    await expect(page.getByText('2ⁿ subsets')).toBeVisible()

    await page.getByPlaceholder('a, b, c').fill('a, b')
    await page.getByRole('button', { name: 'Generate' }).click()

    // The generator shows "|P(A)| = 2² = 4 subsets"
    await expect(page.locator('text=4 subsets').last()).toBeVisible()
  })

  test('sidebar: "Discrete Mathematics Lab" footer text visible', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByText('Discrete Mathematics Lab')).toBeVisible()
  })
})
