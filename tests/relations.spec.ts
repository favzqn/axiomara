import { test, expect } from '@playwright/test'

test.describe('Relations module', () => {

  test('navigates to relations and sees page title', async ({ page }) => {
    await page.goto('/relations')
    await expect(page.getByRole('heading', { name: 'Relations', exact: true })).toBeVisible()
  })

  test('opens a theory topic and verifies content', async ({ page }) => {
    await page.goto('/relations')
    await page.getByRole('button', { name: 'What is a Relation?', exact: true }).click()
    await expect(page.getByRole('button', { name: 'What is a Relation?', exact: true })).toHaveAttribute('data-state', 'open')
    await expect(page.getByText('Think of it this way')).toBeVisible()
  })

  test('builds relation and sees property analysis + matrix + graph', async ({ page }) => {
    await page.goto('/relations')

    await page.getByPlaceholder('1, 2, 3, 4').fill('1,2,3')
    await page.waitForTimeout(300)
    await page.getByPlaceholder('(1,2), (2,3), (3,1)').fill('(1,2),(2,3),(1,3)')
    await page.waitForTimeout(300)

    await page.getByRole('button', { name: 'Build Relation' }).click()
    await page.waitForTimeout(300)

    await expect(page.getByText('Property Analysis')).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Relation Matrix', exact: true })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Directed Graph', exact: true })).toBeVisible()
  })

  test('property checker shows which properties hold', async ({ page }) => {
    await page.goto('/relations')

    await page.getByPlaceholder('1, 2, 3, 4').fill('1,2,3')
    await page.waitForTimeout(300)
    await page.getByPlaceholder('(1,2), (2,3), (3,1)').fill('(1,1),(2,2),(3,3),(1,2),(2,1)')
    await page.waitForTimeout(300)

    await page.getByRole('button', { name: 'Build Relation' }).click()
    await page.waitForTimeout(300)

    await expect(page.getByRole('button', { name: /Reflexive Every element/ })).toBeVisible()
    await expect(page.getByRole('button', { name: /Symmetric If a→b/ })).toBeVisible()
    await expect(page.getByRole('button', { name: /Transitive If a→b and b→c/ })).toBeVisible()
  })

  test('quick add button populates pairs', async ({ page }) => {
    await page.goto('/relations')

    await page.getByPlaceholder('1, 2, 3, 4').fill('1,2,3')
    await page.waitForTimeout(300)

    await page.getByRole('button', { name: 'Cycle' }).click()
    await expect(page.getByPlaceholder('(1,2), (2,3), (3,1)')).toHaveValue('(1,2),(2,3),(3,1)')
  })
})
