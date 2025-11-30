// Toast Notification Examples
// Import toast in any component: import { toast } from "sonner";

// === SUCCESS TOASTS ===

// Basic success
toast.success("Operation successful!");

// Success with description
toast.success("User created successfully!", {
  description: "The new user has been added to the system.",
});

// Success with icon
toast.success("Login successful!", {
  description: "Welcome back! Redirecting to your dashboard...",
  icon: "✓",
});

// === ERROR TOASTS ===

// Basic error
toast.error("Something went wrong!");

// Error with description
toast.error("Failed to save changes", {
  description: "Please check your internet connection and try again.",
});

// Error with icon
toast.error("Security code is incorrect", {
  description: "Please check the code and try again.",
  icon: "🔒",
});

// === WARNING TOASTS ===

// Warning with description
toast.warning("Unsaved changes", {
  description: "You have unsaved changes. Do you want to continue?",
  icon: "⚠️",
});

// === INFO TOASTS ===

// Info notification
toast.info("New update available", {
  description: "Version 2.0 is ready to install.",
  icon: "ℹ️",
});

// === ACTION TOASTS ===

// Toast with action button
toast("Event has been created", {
  description: "Monday, January 3rd at 6:00pm",
  action: {
    label: "Undo",
    onClick: () => console.log("Undo"),
  },
});

// === PROMISE TOASTS ===

// Show loading, success, or error based on promise
const myPromise = () => fetch("/api/data");

toast.promise(myPromise, {
  loading: "Loading...",
  success: (data) => {
    return `Data loaded successfully`;
  },
  error: "Error loading data",
});

// === CUSTOM DURATION ===

// Toast that stays for 10 seconds
toast.success("This will stay for 10 seconds", {
  duration: 10000,
});

// === POSITION ===
// The position is set globally in the Toaster component
// Available positions:
// - top-left
// - top-center
// - top-right (current)
// - bottom-left
// - bottom-center
// - bottom-right

// === DISMISSING TOASTS ===

// Dismiss all toasts
toast.dismiss();

// Dismiss specific toast (save the toast ID)
const toastId = toast.success("Saved!");
toast.dismiss(toastId);

// === AUDIT-SPECIFIC EXAMPLES ===

// Client creation
toast.success("Client profile created", {
  description: "Uganda Commercial Bank Ltd has been added successfully.",
  icon: "✓",
});

// Engagement creation
toast.success("Engagement created", {
  description: "ENG-2024-001 has been successfully created.",
  icon: "✓",
});

// Role assignment
toast.success("Role assigned", {
  description: "User has been assigned the Auditor role.",
  icon: "👤",
});

// File upload
toast.promise(
  uploadFile(),
  {
    loading: "Uploading audit file...",
    success: "Audit file uploaded successfully",
    error: "Failed to upload file",
  }
);

// Validation error
toast.error("Validation failed", {
  description: "Please fill in all required fields before submitting.",
  icon: "⚠️",
});

// Permission denied
toast.error("Access denied", {
  description: "You don't have permission to perform this action.",
  icon: "🔒",
});

// Data export
toast.success("Export complete", {
  description: "Your report has been downloaded successfully.",
  icon: "📥",
});

// Approval notification
toast.info("Pending approval", {
  description: "This engagement requires partner approval.",
  icon: "⏳",
  action: {
    label: "View Details",
    onClick: () => console.log("View details"),
  },
});

// === HELPER FUNCTION ===
function uploadFile() {
  return new Promise((resolve) => {
    setTimeout(resolve, 2000);
  });
}
