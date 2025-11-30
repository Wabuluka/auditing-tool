import { useCallback } from "react";

type ToastOptions = {
  duration?: number;
  type?: "info" | "success" | "error";
};

/**
 * Minimal runtime toast implementation that works in the browser and falls back to console on SSR.
 * This keeps the API matching the original exports: toast(message, opts).
 */
export function toast(message: string, opts?: ToastOptions) {
  if (typeof window !== "undefined" && typeof document !== "undefined") {
    const id = `__toast_${Date.now()}`;
    const el = document.createElement("div");
    el.id = id;
    
    // Create a modern, beautiful toast
    const type = opts?.type || "info";
    const colors = {
      success: "bg-green-500 border-green-400",
      error: "bg-red-500 border-red-400", 
      info: "bg-blue-500 border-blue-400"
    };
    
    const icons = {
      success: "✓",
      error: "✕",
      info: "ℹ"
    };
    
    el.innerHTML = `
      <div class="flex items-start gap-3 p-4 rounded-xl shadow-2xl border-l-4 ${colors[type]} bg-white text-gray-800 min-w-[320px] max-w-[480px]">
        <div class="flex-shrink-0 w-6 h-6 rounded-full ${colors[type]} text-white flex items-center justify-center text-sm font-bold">
          ${icons[type]}
        </div>
        <div class="flex-1">
          <div class="font-semibold text-gray-900 mb-1">${type === 'success' ? 'Success!' : type === 'error' ? 'Error!' : 'Info'}</div>
          <div class="text-gray-700 leading-relaxed">${message}</div>
        </div>
        <button onclick="document.getElementById('${id}').remove()" class="flex-shrink-0 text-gray-400 hover:text-gray-600 font-bold text-lg leading-none">&times;</button>
      </div>
    `;
    
    el.style.position = "fixed";
    el.style.top = "1rem";
    el.style.right = "1rem";
    el.style.zIndex = "10000";
    el.style.animation = "slideIn 0.3s ease-out";
    
    // Add CSS animation if not already added
    if (!document.querySelector('#toast-styles')) {
      const style = document.createElement('style');
      style.id = 'toast-styles';
      style.textContent = `
        @keyframes slideIn {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        @keyframes slideOut {
          from {
            transform: translateX(0);
            opacity: 1;
          }
          to {
            transform: translateX(100%);
            opacity: 0;
          }
        }
      `;
      document.head.appendChild(style);
    }
    
    document.body.appendChild(el);
    
    const timeout = opts?.duration ?? 5000;
    setTimeout(() => {
      const node = document.getElementById(id);
      if (node) {
        node.style.animation = "slideOut 0.3s ease-in";
        setTimeout(() => {
          if (document.body.contains(node)) {
            document.body.removeChild(node);
          }
        }, 300);
      }
    }, timeout);
  } else {
    // fallback for server-side rendering or tests
    console.log("toast:", message, opts);
  }
}

/**
 * Hook wrapper for the toast function to match the expected useToast API.
 */
export function useToast() {
  const show = useCallback((message: string, opts?: ToastOptions) => {
    toast(message, opts);
  }, []);

  return { show };
}