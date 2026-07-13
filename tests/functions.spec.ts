import { test, expect } from '@playwright/test'

test.describe('Functions module', () => {

  test('navigates to functions and sees page title', async ({ page }) => {
    await page.goto('/functions')
    await expect(page.getByRole('heading', { name: 'Functions', exact: true })).toBeVisible()
  })

  test('opens a theory topic', async ({ page }) => {
    await page.goto('/functions')
    await page.getByRole('button', { name: 'What is a Function?', exact: true }).click()
    await expect(page.getByRole('button', { name: 'What is a Function?', exact: true })).toHaveAttribute('data-state', 'open')
    await expect(page.getByText('vending machine')).toBeVisible()
  })

  test('builds a bijective function and checks properties', async ({ page }) => {
    await page.goto('/functions')

    await page.getByPlaceholder('Domain — e.g. 1, 2, 3').fill('1,2,3')
    await page.getByPlaceholder('Codomain — e.g. a, b, c').fill('a,b,c')
    await page.getByPlaceholder('Mappings — e.g. 1->a, 2->b, 3->a').fill('1->a,2->b,3->c')
    await page.waitForTimeout(300)

    await page.getByRole('button', { name: 'Build' }).click()
    await page.waitForTimeout(300)

    await expect(page.getByText('Function Definition')).toBeVisible()
    await expect(page.getByText('Range', { exact: true })).toBeVisible()
  })

  test('property checker shows injective, surjective, bijective', async ({ page }) => {
    await page.goto('/functions')

    await page.getByPlaceholder('Domain — e.g. 1, 2, 3').fill('1,2,3')
    await page.getByPlaceholder('Codomain — e.g. a, b, c').fill('a,b,c')
    await page.getByPlaceholder('Mappings — e.g. 1->a, 2->b, 3->a').fill('1->a,2->b,3->c')
    await page.waitForTimeout(300)

    await page.getByRole('button', { name: 'Build' }).click()
    await page.waitForTimeout(300)

    await page.getByRole('button', { name: 'Check Properties' }).click()
    await page.waitForTimeout(300)

    await expect(page.getByText('injective', { exact: true })).toBeVisible()
    await expect(page.getByText('surjective', { exact: true })).toBeVisible()
    await expect(page.getByText('bijective', { exact: true })).toBeVisible()
  })

  test('mapping diagram renders after building function', async ({ page }) => {
    await page.goto('/functions')

    await page.getByPlaceholder('Domain — e.g. 1, 2, 3').fill('1,2,3')
    await page.getByPlaceholder('Codomain — e.g. a, b, c').fill('a,b,c')
    await page.getByPlaceholder('Mappings — e.g. 1->a, 2->b, 3->a').fill('1->a,2->b,3->c')
    await page.waitForTimeout(300)

    await page.getByRole('button', { name: 'Build' }).click()
    await page.waitForTimeout(300)

    await expect(page.getByRole('heading', { name: 'Mapping Diagram', exact: true })).toBeVisible()
  })
})
