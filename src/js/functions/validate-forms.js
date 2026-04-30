import JustValidate from 'just-validate';
import Inputmask from '../../../node_modules/inputmask/dist/inputmask.es6.js';

export const validateForms = (selector, rules, checkboxes = [], afterSend) => {
  const form = document?.querySelector(selector);
  const telSelector = form?.querySelector('input[type="tel"]');

  if (!form) {
    console.error('Нет такого селектора!');
    return false;
  }

  if (!rules) {
    console.error('Вы не передали правила валидации!');
    return false;
  }

  if (telSelector) {
    const inputMask = new Inputmask('+7 (999) 999-99-99');
    inputMask.mask(telSelector);

    for (const item of rules) {
      if (item.tel) {
        item.rules.push({
          rule: 'function',
          validator() {
            const phone = telSelector.inputmask.unmaskedvalue();
            return phone.length === 10;
          },
          errorMessage: item.telError
        });
      }
    }
  }

  const validation = new JustValidate(selector);

  for (const item of rules) {
    validation.addField(item.ruleSelector, item.rules);
  }

  if (checkboxes.length) {
    for (const item of checkboxes) {
      validation.addRequiredGroup(item.selector, item.errorMessage);
    }
  }

  validation.onSuccess((ev) => {
    const formData = new FormData(ev.target);
    const xhr = new XMLHttpRequest();

    xhr.onreadystatechange = () => {
      if (xhr.readyState === 4 && xhr.status === 200) {
        if (afterSend) {
          afterSend();
        }
        console.log('Отправлено');
      }
    };

    xhr.open('POST', 'mail.php', true);
    xhr.send(formData);
    ev.target.reset();
  });
};
