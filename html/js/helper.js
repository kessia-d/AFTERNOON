// ============================================
// HELPER.JS - Utility Functions
// ============================================

// ---- VALIDATION HELPERS ----
const validators = {
    isEmail: function(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    },

    isPhone: function(phone) {
        const regex = /^[\d\s\-\+\(\)]{7,}$/;
        return regex.test(phone);
    },

    isUsername: function(username) {
        return username.length >= 3 && username.length <= 20;
    },

    isPassword: function(password) {
        return password.length >= 6;
    },

    isNotEmpty: function(value) {
        return value && value.trim().length > 0;
    }
};

// ---- DOM HELPERS ----
const dom = {
    getElementById: function(id) {
        return document.getElementById(id);
    },

    getByClass: function(className) {
        return document.getElementsByClassName(className);
    },

    getByTag: function(tag) {
        return document.getElementsByTagName(tag);
    },

    show: function(element) {
        if (element) element.style.display = "block";
    },

    hide: function(element) {
        if (element) element.style.display = "none";
    },

    setText: function(elementId, text) {
        const element = document.getElementById(elementId);
        if (element) element.textContent = text;
    },

    getValue: function(elementId) {
        const element = document.getElementById(elementId);
        return element ? element.value : "";
    },

    setValue: function(elementId, value) {
        const element = document.getElementById(elementId);
        if (element) element.value = value;
    },

    addClass: function(element, className) {
        if (element) element.classList.add(className);
    },

    removeClass: function(element, className) {
        if (element) element.classList.remove(className);
    },

    toggleClass: function(element, className) {
        if (element) element.classList.toggle(className);
    }
};

// ---- MESSAGE HELPERS ----
const messages = {
    showSuccess: function(message, duration = 3000) {
        const container = document.createElement("div");
        container.style.cssText = "position: fixed; top: 20px; right: 20px; background: #10b981; color: white; padding: 16px 20px; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.15); z-index: 9999; font-size: 14px;";
        container.textContent = message;
        document.body.appendChild(container);
        setTimeout(() => container.remove(), duration);
    },

    showError: function(message, duration = 3000) {
        const container = document.createElement("div");
        container.style.cssText = "position: fixed; top: 20px; right: 20px; background: #ef4444; color: white; padding: 16px 20px; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.15); z-index: 9999; font-size: 14px;";
        container.textContent = message;
        document.body.appendChild(container);
        setTimeout(() => container.remove(), duration);
    },

    showInfo: function(message, duration = 3000) {
        const container = document.createElement("div");
        container.style.cssText = "position: fixed; top: 20px; right: 20px; background: #3b82f6; color: white; padding: 16px 20px; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.15); z-index: 9999; font-size: 14px;";
        container.textContent = message;
        document.body.appendChild(container);
        setTimeout(() => container.remove(), duration);
    }
};

// ---- STORAGE HELPERS ----
const storage = {
    set: function(key, value) {
        try {
            localStorage.setItem(key, typeof value === "string" ? value : JSON.stringify(value));
        } catch (e) {
            console.error("Storage error:", e);
        }
    },

    get: function(key) {
        try {
            const value = localStorage.getItem(key);
            return value ? JSON.parse(value) : null;
        } catch (e) {
            return localStorage.getItem(key);
        }
    },

    remove: function(key) {
        localStorage.removeItem(key);
    },

    clear: function() {
        localStorage.clear();
    }
};

// ---- FORM HELPERS ----
const forms = {
    validateForm: function(fields) {
        for (let field of fields) {
            if (!validators.isNotEmpty(dom.getValue(field.id))) {
                messages.showError(`${field.name} is required`);
                return false;
            }
            if (field.type === "email" && !validators.isEmail(dom.getValue(field.id))) {
                messages.showError(`${field.name} is invalid`);
                return false;
            }
            if (field.type === "phone" && !validators.isPhone(dom.getValue(field.id))) {
                messages.showError(`${field.name} is invalid`);
                return false;
            }
        }
        return true;
    },

    getFormData: function(formId) {
        const form = document.getElementById(formId);
        if (!form) return null;
        return new FormData(form);
    },

    clearForm: function(formId) {
        const form = document.getElementById(formId);
        if (form) form.reset();
    }
};

// ---- API HELPERS ----
const apiHelpers = {
    handleResponse: function(response) {
        if (response.ok) {
            return response.json().then(data => {
                messages.showSuccess("Success!");
                return data;
            });
        } else {
            return response.json().then(data => {
                messages.showError(data.message || "An error occurred");
                throw new Error(data.message || "HTTP Error");
            });
        }
    },

    get: function(url) {
        return fetch(url, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${localStorage.getItem("token")}`,
                "Content-Type": "application/json"
            }
        }).then(response => apiHelpers.handleResponse(response));
    },

    post: function(url, data) {
        return fetch(url, {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${localStorage.getItem("token")}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        }).then(response => apiHelpers.handleResponse(response));
    },

    put: function(url, data) {
        return fetch(url, {
            method: "PUT",
            headers: {
                "Authorization": `Bearer ${localStorage.getItem("token")}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        }).then(response => apiHelpers.handleResponse(response));
    },

    delete: function(url) {
        return fetch(url, {
            method: "DELETE",
            headers: {
                "Authorization": `Bearer ${localStorage.getItem("token")}`,
                "Content-Type": "application/json"
            }
        }).then(response => apiHelpers.handleResponse(response));
    }
};

// ---- UTILITY HELPERS ----
const utils = {
    redirect: function(path) {
        window.location.href = path;
    },

    delay: function(milliseconds) {
        return new Promise(resolve => setTimeout(resolve, milliseconds));
    },

    formatDate: function(date) {
        return new Date(date).toLocaleDateString();
    },

    getQueryParam: function(param) {
        const urlParams = new URLSearchParams(window.location.search);
        return urlParams.get(param);
    }
};
