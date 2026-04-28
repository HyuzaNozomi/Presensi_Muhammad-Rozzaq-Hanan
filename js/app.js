import { DashboardView } from './views/DashboardView.js';
import { StudentService } from './services/StudentService.js';
import { DashboardPresenter } from './presenters/DashboardPresenter.js';

/**
 * Application Entry Point
 * Menginisialisasi dependency injection dan memulai aplikasi
 */
(function initApp() {
  try {
    // Initialize dependencies
    const service = new StudentService('students');
    const view = new DashboardView();

    // Create presenter (ties everything together)
    new DashboardPresenter(view, service);

    console.log('✅ Application initialized successfully');
  } catch (error) {
    console.error('❌ Failed to initialize application:', error);
    document.body.innerHTML = '<div style="color: red; padding: 20px;">Error initializing app: ' + error.message + '</div>';
  }
})();
