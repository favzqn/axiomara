import { test, expect } from '@playwright/test'

test.describe('Induction module', () => {

  test('navigates to induction and sees page title', async ({ page }) => {
    await page.goto('/induction')
    await expect(page.getByRole('heading', { name: 'Mathematical Induction', exact: true })).toBeVisible()
  })

  test('opens a theory topic', async ({ page }) => {
    await page.goto('/induction')
    await page.getByRole('button', { name: 'What is Proof by Induction?', exact: true }).click()
    await expect(page.getByRole('button', { name: 'What is Proof by Induction?', exact: true })).toHaveAttribute('data-state', 'open')
    await expect(page.getByText('dominoes')).toBeVisible()
  })

  test('selects Simple Induction + Sum of odd numbers, generates proof with 4 steps', async ({ page }) => {
    await page.goto('/induction')

    await page.getByRole('button', { name: /Simple Induction.*P\(k\)/ }).click()
    await page.waitForTimeout(300)

    await page.locator('input[type="radio"][value="oddSum"]').check()
    await page.waitForTimeout(300)

    await page.getByRole('button', { name: 'Generate Proof' }).click()
    await page.waitForTimeout(300)

    await expect(page.getByText('Statement to prove')).toBeVisible()
    await expect(page.getByText('Step 1 of 4')).toBeVisible()
    await expect(page.getByText('Base Case').first()).toBeVisible()
  })

  test('clicks through proof steps with Next button', async ({ page }) => {
    await page.goto('/induction')

    await page.getByRole('button', { name: /Simple Induction.*P\(k\)/ }).click()
    await page.waitForTimeout(300)

    await page.locator('input[type="radio"][value="oddSum"]').check()
    await page.waitForTimeout(300)

    await page.getByRole('button', { name: 'Generate Proof' }).click()
    await page.waitForTimeout(300)

    await expect(page.getByText('Step 1 of 4')).toBeVisible()

    await page.getByRole('button', { name: 'Next' }).click()
    await expect(page.getByText('Step 2 of 4')).toBeVisible()

    await page.getByRole('button', { name: 'Next' }).click()
    await expect(page.getByText('Step 3 of 4')).toBeVisible()

    await page.getByRole('button', { name: 'Next' }).click()
    await expect(page.getByText('Step 4 of 4')).toBeVisible()

    await expect(page.getByRole('button', { name: 'Next' })).toBeDisabled()
  })

  test('switches to Strong Induction and generates different hypothesis', async ({ page }) => {
    await page.goto('/induction')

    await page.getByRole('button', { name: /Simple Induction.*P\(k\)/ }).click()
    await page.waitForTimeout(300)
    await page.locator('input[type="radio"][value="oddSum"]').check()
    await page.waitForTimeout(300)
    await page.getByRole('button', { name: 'Generate Proof' }).click()
    await page.waitForTimeout(300)

    await expect(page.getByText('Inductive Hypothesis').first()).toBeVisible()

    await page.getByRole('button', { name: /Strong Induction.*P\(1\)∧/ }).click()
    await page.waitForTimeout(300)
    await page.getByRole('button', { name: 'Generate Proof' }).click()
    await page.waitForTimeout(300)

    await expect(page.getByText('Strong Inductive Hypothesis').first()).toBeVisible()
  })

  test('domino visualizer renders and play starts animation', async ({ page }) => {
    await page.goto('/induction')

    await page.getByRole('button', { name: /Simple Induction.*P\(k\)/ }).click()
    await page.waitForTimeout(300)
    await page.locator('input[type="radio"][value="oddSum"]').check()
    await page.waitForTimeout(300)
    await page.getByRole('button', { name: 'Generate Proof' }).click()
    await page.waitForTimeout(300)

    await expect(page.getByText('Domino Chain')).toBeVisible()

    const dominoCard = page.locator('.rounded-lg.border').filter({ hasText: 'Domino Chain' })
    const playBtn = dominoCard.locator('button').last()
    await playBtn.click()
    await page.waitForTimeout(600)
  })
})
