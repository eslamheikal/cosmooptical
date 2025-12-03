// Toast Notification System
class Toast {
  static show(message, type = 'info', duration = 3000) {
    // Remove existing toasts
    const existing = document.querySelector('.toast-container');
    if (existing) {
      existing.remove();
    }

    // Create toast container
    const container = document.createElement('div');
    container.className = 'toast-container';
    container.innerHTML = `
      <div class="toast toast-${type}">
        <div class="toast-icon">${this.getIcon(type)}</div>
        <div class="toast-message">${message}</div>
        <button class="toast-close" onclick="this.parentElement.parentElement.remove()">×</button>
      </div>
    `;

    // Add styles if not already added
    if (!document.getElementById('toast-styles')) {
      const style = document.createElement('style');
      style.id = 'toast-styles';
      style.textContent = `
        .toast-container {
          position: fixed;
          top: 20px;
          left: 20px;
          z-index: 10000;
          animation: slideInLeft 0.3s ease;
        }

        @keyframes slideInLeft {
          from {
            transform: translateX(-100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }

        .toast {
          display: flex;
          align-items: center;
          gap: 12px;
          background: #ffffff;
          border-radius: 12px;
          padding: 14px 18px;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
          min-width: 300px;
          max-width: 400px;
        }

        .toast-success {
          border-right: 4px solid #22c55e;
        }

        .toast-error {
          border-right: 4px solid #ef4444;
        }

        .toast-info {
          border-right: 4px solid #3b82f6;
        }

        .toast-warning {
          border-right: 4px solid #f59e0b;
        }

        .toast-icon {
          font-size: 20px;
          flex-shrink: 0;
        }

        .toast-message {
          flex: 1;
          font-size: 14px;
          color: #111827;
          font-weight: 500;
        }

        .toast-close {
          background: none;
          border: none;
          font-size: 24px;
          color: #6b7280;
          cursor: pointer;
          padding: 0;
          width: 24px;
          height: 24px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .toast-close:hover {
          color: #111827;
        }

        @media (max-width: 768px) {
          .toast-container {
            left: 16px;
            right: 16px;
            top: 16px;
          }
          .toast {
            min-width: auto;
            width: 100%;
          }
        }
      `;
      document.head.appendChild(style);
    }

    document.body.appendChild(container);

    // Auto remove after duration
    if (duration > 0) {
      setTimeout(() => {
        if (container.parentElement) {
          container.style.animation = 'slideOutLeft 0.3s ease';
          setTimeout(() => container.remove(), 300);
        }
      }, duration);
    }

    // Add slide out animation
    if (!document.getElementById('toast-styles').textContent.includes('slideOutLeft')) {
      const style = document.getElementById('toast-styles');
      style.textContent += `
        @keyframes slideOutLeft {
          from {
            transform: translateX(0);
            opacity: 1;
          }
          to {
            transform: translateX(-100%);
            opacity: 0;
          }
        }
      `;
    }
  }

  static getIcon(type) {
    const icons = {
      success: '✅',
      error: '❌',
      warning: '⚠️',
      info: 'ℹ️'
    };
    return icons[type] || icons.info;
  }

  static success(message, duration) {
    this.show(message, 'success', duration);
  }

  static error(message, duration) {
    this.show(message, 'error', duration);
  }

  static warning(message, duration) {
    this.show(message, 'warning', duration);
  }

  static info(message, duration) {
    this.show(message, 'info', duration);
  }
}

// Make Toast available globally
window.Toast = Toast;

