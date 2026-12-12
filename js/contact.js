(() => {
  const form = document.querySelector("#inquiry-form");
  const nameInput = document.querySelector("#visitor-name");
  const phoneInput = document.querySelector("#visitor-phone");
  const emailInput = document.querySelector("#visitor-email");
  const messageInput = document.querySelector("#inquiry-message");
  const consentInput = document.querySelector("#privacy-consent");
  const submitButton = document.querySelector("#contact-submit");
  const status = document.querySelector("#contact-form-status");

  if (!form || !nameInput || !phoneInput || !emailInput || !messageInput || !consentInput || !submitButton || !status) {
    return;
  }

  const fieldRules = [
    {
      input: nameInput,
      error: document.querySelector("#visitor-name-error"),
      validate: (value) => value ? "" : "請輸入姓名。"
    },
    {
      input: phoneInput,
      error: document.querySelector("#visitor-phone-error"),
      validate: (value) => {
        if (!value) {
          return "請輸入電話號碼。";
        }
        const normalizedPhone = value.replace(/[\s()-]/g, "");
        return /^\+?\d{8,15}$/.test(normalizedPhone)
          ? ""
          : "請輸入有效電話，例如 0912-345-678 或 +886 912 345 678。";
      }
    },
    {
      input: emailInput,
      error: document.querySelector("#visitor-email-error"),
      validate: (value) => {
        if (!value) {
          return "請輸入 Email。";
        }
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
          ? ""
          : "請輸入有效的 Email 格式，例如 name@example.com。";
      }
    },
    {
      input: messageInput,
      error: document.querySelector("#inquiry-message-error"),
      validate: (value) => value ? "" : "請輸入諮詢內容。"
    }
  ];

  const consentError = document.querySelector("#privacy-consent-error");
  if (!fieldRules.every((rule) => rule.error) || !consentError) {
    return;
  }

  const setFieldError = (input, error, message) => {
    error.textContent = message;
    error.hidden = !message;
    if (message) {
      input.setAttribute("aria-invalid", "true");
    } else {
      input.removeAttribute("aria-invalid");
    }
  };

  const validateField = (rule) => {
    const message = rule.validate(rule.input.value.trim());
    setFieldError(rule.input, rule.error, message);
    return !message;
  };

  const validateConsent = () => {
    const message = consentInput.checked ? "" : "請勾選個資告知同意後再進行欄位確認。";
    setFieldError(consentInput, consentError, message);
    return !message;
  };

  const clearStatus = () => {
    status.textContent = "";
    status.hidden = true;
    delete status.dataset.state;
  };

  fieldRules.forEach((rule) => {
    rule.input.addEventListener("input", () => {
      if (rule.input.getAttribute("aria-invalid") === "true") {
        validateField(rule);
      }
      clearStatus();
    });
  });

  consentInput.addEventListener("change", () => {
    if (consentInput.getAttribute("aria-invalid") === "true") {
      validateConsent();
    }
    clearStatus();
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    clearStatus();

    let firstInvalidField = null;
    fieldRules.forEach((rule) => {
      if (!validateField(rule) && !firstInvalidField) {
        firstInvalidField = rule.input;
      }
    });

    if (!validateConsent() && !firstInvalidField) {
      firstInvalidField = consentInput;
    }

    status.hidden = false;
    if (firstInvalidField) {
      status.dataset.state = "error";
      status.textContent = "欄位檢查未通過，請修正上方標示的內容。";
      firstInvalidField.focus();
      return;
    }

    status.dataset.state = "success";
    status.textContent = "欄位驗證完成。此網站尚未連接後端，資料未傳送或儲存；這不代表已完成預約或聯絡。";
  });

  submitButton.disabled = false;
})();
