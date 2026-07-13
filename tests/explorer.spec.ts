import { test, expect } from '@playwright/test'

test.describe('The Explorer persona', () => {

  test('sidebar links all work: Home, Sets, Logic, Boolean', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByRole('heading', { name: 'Axiomara', exact: true })).toBeVisible()

    await page.locator('aside a[href="/sets"]').click()
    await expect(page).toHaveURL(/\/sets/)
    await expect(page.getByRole('heading', { name: 'Set Theory', exact: true })).toBeVisible()

    await page.locator('aside a[href="/logic"]').click()
    await expect(page).toHaveURL(/\/logic/)
    await expect(page.getByRole('heading', { name: 'Logic', exact: true })).toBeVisible()

    await page.locator('aside a[href="/boolean"]').click()
    await expect(page).toHaveURL(/\/boolean/)
    await expect(page.getByRole('heading', { name: 'Boolean Algebra', exact: true })).toBeVisible()

    await page.locator('aside a[href="/"]').click()
    await expect(page).toHaveURL(/\/$/)
    await expect(page.getByRole('heading', { name: 'Axiomara', exact: true })).toBeVisible()
  })

  test('Sets: opens all theory topics', async ({ page }) => {
    await page.goto('/sets')
    const topics = [
      'What is a Set?',
      'Subsets',
      'Universal Set',
      'Union',
      'Intersection',
      'Difference',
      'Power Set',
      'Cartesian Product',
    ]
    for (const topic of topics) {
      await page.getByRole('button', { name: new RegExp(topic) }).click()
      await expect(page.getByRole('button', { name: new RegExp(topic) })).toHaveAttribute('data-state', 'open')
    }
  })

  test('Logic: opens all theory topics', async ({ page }) => {
    await page.goto('/logic')
    const topics = [
      'What is a Proposition',
      'Conjunction',
      'Disjunction',
      'Negation',
      'Implication',
      'Biconditional',
      'Truth Tables',
      'Logical Equivalence',
    ]
    for (const topic of topics) {
      await page.getByRole('button', { name: new RegExp(topic) }).click()
      await expect(page.getByRole('button', { name: new RegExp(topic) })).toHaveAttribute('data-state', 'open')
    }
  })

  test('Boolean: opens all theory topics', async ({ page }) => {
    await page.goto('/boolean')
    const topics = [
      'Boolean Algebra',
      'Three Operations',
      'Boolean Laws',
      'De Morgan',
      'Simplification',
      'Karnaugh Maps',
      'Logic Circuits',
    ]
    for (const topic of topics) {
      await page.getByRole('button', { name: new RegExp(topic) }).click()
      await expect(page.getByRole('button', { name: new RegExp(topic) })).toHaveAttribute('data-state', 'open')
    }
  })

  test('Sets: Venn diagram renders for 1, 2, 3 sets', async ({ page }) => {
    await page.goto('/sets')
    await expect(page.getByText('Create sets to visualize')).toBeVisible()

    await page.getByPlaceholder('Set name').fill('A')
    await page.getByPlaceholder('comma-separated').fill('1, 2')
    await page.getByRole('button', { name: 'Add Set' }).click()
    await expect(page.getByText('Create sets to visualize')).not.toBeVisible()

    await page.getByPlaceholder('Set name').fill('B')
    await page.getByPlaceholder('comma-separated').fill('2, 3')
    await page.getByRole('button', { name: 'Add Set' }).click()

    await page.getByPlaceholder('Set name').fill('C')
    await page.getByPlaceholder('comma-separated').fill('1, 3')
    await page.getByRole('button', { name: 'Add Set' }).click()
  })

  test('Home: clicking module cards navigates correctly', async ({ page }) => {
    await page.goto('/')
    await page.locator('a[href="/sets"]').first().click()
    await expect(page).toHaveURL(/\/sets/)

    await page.goto('/')
    await page.locator('a[href="/logic"]').first().click()
    await expect(page).toHaveURL(/\/logic/)

    await page.goto('/')
    await page.locator('a[href="/boolean"]').first().click()
    await expect(page).toHaveURL(/\/boolean/)
  })

  test('Boolean: variable count switcher updates minterm range', async ({ page }) => {
    await page.goto('/boolean')

    await expect(page.getByRole('button', { name: 'm7', exact: true })).toBeVisible()
    await expect(page.getByRole('button', { name: 'm8', exact: true })).not.toBeVisible()

    await page.getByRole('button', { name: '2', exact: true }).click()
    await expect(page.getByRole('button', { name: 'm3', exact: true })).toBeVisible()
    await expect(page.getByRole('button', { name: 'm4', exact: true })).not.toBeVisible()

    await page.getByRole('button', { name: '4', exact: true }).click()
    await expect(page.getByRole('button', { name: 'm15', exact: true })).toBeVisible()
  })

  test('Logic: operator button insertions work', async ({ page }) => {
    await page.goto('/logic')
    await page.getByRole('button', { name: 'P', exact: true }).click()
    await page.getByRole('button', { name: '∧', exact: true }).click()
    await page.getByRole('button', { name: 'Q', exact: true }).click()

    const input = page.getByPlaceholder(/P ∧ Q/)
    await expect(input).toHaveValue('P∧Q')
  })

  test('Set: Power Set generator works', async ({ page }) => {
    await page.goto('/sets')
    await page.getByPlaceholder('a, b, c').fill('a, b, c')
    await page.getByRole('button', { name: 'Generate' }).click()
    await expect(page.getByText('8 subsets')).toBeVisible()
  })

  test('full flow: read theory → create expression → view truth table → see steps', async ({ page }) => {
    await page.goto('/logic')

    await page.getByRole('button', { name: 'What is a Proposition' }).click()
    await expect(page.getByText('light switch')).toBeVisible()

    await page.getByPlaceholder(/P ∧ Q/).fill('P→Q')
    await page.waitForTimeout(300)

    await page.getByRole('button', { name: 'Generate Truth Table' }).click()
    await expect(page.getByText('Rows: 4')).toBeVisible()

    const pBtn = page.getByRole('button', { name: /P =/ })
    await pBtn.click()
    await expect(pBtn).toContainText('T')
  })
})
