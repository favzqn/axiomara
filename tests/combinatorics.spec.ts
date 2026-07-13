import { test, expect } from '@playwright/test'

test.describe('Combinatorics module', () => {

  test('navigates to combinatorics and sees page title', async ({ page }) => {
    await page.goto('/combinatorics')
    await expect(page.getByRole('heading', { name: 'Combinatorics', exact: true })).toBeVisible()
  })

  test('opens theory topics and verifies they expand', async ({ page }) => {
    await page.goto('/combinatorics')
    const topics = [
      'What is Combinatorics?',
      'Permutations P(n, r)',
      'Combinations C(n, r)',
      'Binomial Theorem',
    ]
    for (const topic of topics) {
      await page.getByRole('button', { name: topic, exact: true }).click()
      await expect(page.getByRole('button', { name: topic, exact: true })).toHaveAttribute('data-state', 'open')
    }
  })

  test('calculator: Permutation P(5,3) = 60', async ({ page }) => {
    await page.goto('/combinatorics')

    await page.locator('select').selectOption('permutation')

    const nInput = page.getByRole('spinbutton').first()
    const rInput = page.getByRole('spinbutton').nth(1)
    await nInput.click()
    await nInput.fill('5')
    await rInput.click()
    await rInput.fill('3')
    await page.waitForTimeout(300)

    await page.getByRole('button', { name: 'Calculate' }).click()
    await page.waitForTimeout(300)

    await expect(page.getByText('Result')).toBeVisible()
    await expect(page.getByText('60').first()).toBeVisible()
  })

  test('calculator: Combination C(5,3) = 10', async ({ page }) => {
    await page.goto('/combinatorics')

    await page.locator('select').selectOption('combination')

    const nInput = page.getByRole('spinbutton').first()
    const rInput = page.getByRole('spinbutton').nth(1)
    await nInput.click()
    await nInput.fill('5')
    await rInput.click()
    await rInput.fill('3')
    await page.waitForTimeout(300)

    await page.getByRole('button', { name: 'Calculate' }).click()
    await page.waitForTimeout(300)

    await expect(page.getByText('Result')).toBeVisible()
    await expect(page.getByText('10').first()).toBeVisible()
  })

  test('Pascal Triangle: change depth and verify renders', async ({ page }) => {
    await page.goto('/combinatorics')

    const slider = page.getByRole('slider')
    await slider.fill('5')
    await page.waitForTimeout(300)

    await expect(page.getByRole('heading', { name: "Pascal's Triangle" }).first()).toBeVisible()
  })

  test('Visualization: click play button starts animation', async ({ page }) => {
    await page.goto('/combinatorics')

    const playBtn = page.getByRole('button', { name: 'Play' })
    await expect(playBtn).toBeVisible()
    await playBtn.click()

    await expect(page.getByRole('button', { name: 'Stop' })).toBeVisible()
  })
})
