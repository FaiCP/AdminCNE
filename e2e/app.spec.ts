import { test as base, expect } from '@playwright/test';

type Fixture = {
  authedPage: void;
};

const test = base.extend<Fixture>({
  authedPage: async ({ page }, use) => {
    await page.addInitScript(() => {
      sessionStorage.setItem('authToken', 'test-e2e-token');
      sessionStorage.setItem('userName', 'E2E User');
    });
    await use();
  },
});

test.describe('Login', () => {
  test('should show login form at /login/index', async ({ page }) => {
    await page.goto('/login/index');
    await expect(page.locator('h2')).toContainText('Iniciar sesión');
    await expect(page.locator('input[formcontrolname="email"]')).toBeVisible();
    await expect(page.locator('input[formcontrolname="password"]')).toBeVisible();
  });

  test('should show validation errors on empty submit', async ({ page }) => {
    await page.goto('/login/index');
    await page.locator('button[type="submit"]').click();
    await expect(page.locator('mat-error')).toContainText('requerido');
  });

  test('should redirect to /login/index when no token', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveURL(/login/);
  });
});

test.describe('Authenticated navigation', () => {
  test('should show sidebar and topbar when authenticated', async ({ page }) => {
    await page.addInitScript(() => {
      sessionStorage.setItem('authToken', 'test-e2e-token');
      sessionStorage.setItem('userName', 'E2E User');
    });
    await page.goto('/');
    await expect(page.locator('.cne-sidebar')).toBeVisible();
    await expect(page.locator('.cne-topbar')).toBeVisible();
  });

  test('should display logged-in username in topbar', async ({ page }) => {
    await page.addInitScript(() => {
      sessionStorage.setItem('authToken', 'test-e2e-token');
      sessionStorage.setItem('userName', 'E2E User');
    });
    await page.goto('/');
    await expect(page.locator('.topbar-username')).toContainText('E2E User');
  });

  test('should navigate to Inventario', async ({ page }) => {
    await page.addInitScript(() => {
      sessionStorage.setItem('authToken', 'test-e2e-token');
      sessionStorage.setItem('userName', 'E2E User');
    });
    await page.goto('/');
    await page.locator('a[href="/inventario/index"]').click();
    await expect(page).toHaveURL(/inventario/);
  });

  test('should navigate to Personal', async ({ page }) => {
    await page.addInitScript(() => {
      sessionStorage.setItem('authToken', 'test-e2e-token');
      sessionStorage.setItem('userName', 'E2E User');
    });
    await page.goto('/');
    await page.locator('a[href="/personal/index"]').click();
    await expect(page).toHaveURL(/personal/);
  });

  test('should navigate to Prestamos', async ({ page }) => {
    await page.addInitScript(() => {
      sessionStorage.setItem('authToken', 'test-e2e-token');
      sessionStorage.setItem('userName', 'E2E User');
    });
    await page.goto('/');
    await page.locator('a[href="/prestamos/index"]').click();
    await expect(page).toHaveURL(/prestamos/);
  });

  test('should navigate to Suministros', async ({ page }) => {
    await page.addInitScript(() => {
      sessionStorage.setItem('authToken', 'test-e2e-token');
      sessionStorage.setItem('userName', 'E2E User');
    });
    await page.goto('/');
    await page.locator('a[href="/suministros/index"]').click();
    await expect(page).toHaveURL(/suministros/);
  });

  test('should navigate to Custodios', async ({ page }) => {
    await page.addInitScript(() => {
      sessionStorage.setItem('authToken', 'test-e2e-token');
      sessionStorage.setItem('userName', 'E2E User');
    });
    await page.goto('/');
    await page.locator('a[href="/custodio/index"]').click();
    await expect(page).toHaveURL(/custodio/);
  });

  test('should navigate to Historial', async ({ page }) => {
    await page.addInitScript(() => {
      sessionStorage.setItem('authToken', 'test-e2e-token');
      sessionStorage.setItem('userName', 'E2E User');
    });
    await page.goto('/');
    await page.locator('a[href="/historial/index"]').click();
    await expect(page).toHaveURL(/historial/);
  });
});

test.describe('Sidebar toggle', () => {
  test('should toggle sidebar collapsed state', async ({ page }) => {
    await page.addInitScript(() => {
      sessionStorage.setItem('authToken', 'test-e2e-token');
      sessionStorage.setItem('userName', 'E2E User');
    });
    await page.goto('/');
    const sidebar = page.locator('.cne-sidebar');
    const toggleBtn = page.locator('.sidebar-toggle-btn');
    await toggleBtn.click();
    await expect(sidebar).toHaveClass(/collapsed/);
    await toggleBtn.click();
    await expect(sidebar).not.toHaveClass(/collapsed/);
  });
});

test.describe('Theme toggle', () => {
  test('should toggle dark mode', async ({ page }) => {
    await page.addInitScript(() => {
      sessionStorage.setItem('authToken', 'test-e2e-token');
      sessionStorage.setItem('userName', 'E2E User');
    });
    await page.goto('/');
    const toggleBtn = page.locator('.topbar-theme-toggle');
    await expect(toggleBtn).toBeVisible();
    await toggleBtn.click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await toggleBtn.click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  });
});

test.describe('Accessibility', () => {
  test('should have skip navigation link', async ({ page }) => {
    await page.addInitScript(() => {
      sessionStorage.setItem('authToken', 'test-e2e-token');
      sessionStorage.setItem('userName', 'E2E User');
    });
    await page.goto('/');
    const skipLink = page.locator('.skip-link');
    await expect(skipLink).toHaveText('Saltar al contenido principal');
  });
});