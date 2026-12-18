# MenuLink Localization Guide (`LOCALIZATION.md`)

## Arabic Localization Rules (Egyptian Dialect)
- Write all Arabic UI copy in **natural, polite Cairene Egyptian Arabic (عامية مصرية عصرية ومهذبة)**—the way an educated Egyptian founder talks to café and restaurant owners.
- **NEVER translate English strings word-for-word.** Rewrite every headline, button, and description from scratch so it sounds native.
- Use everyday Egyptian verbs and connectors (`دلوقتي`، `عشان`، `إزاي`، `ليه`، `مفيش`، `على طول`، `بضغطة واحدة`، `من غير تعقيد`).
- **Ban stiff MSA/Fusha connectors and calques**: `سوف`، `يجب`، `حيث أن`، `يرجى`، `لا تتردد`، `للحصول على`، `تم تصميمه لـ`، `مرحباً بك في`.
- **Ban exaggerated street slang**: keep the tone trustworthy, warm, and professional.
- **Typography & RTL**:
  - Reset `letter-spacing: 0` on all Arabic elements (non-zero tracking breaks connected Arabic letters).
  - Use `IBM Plex Sans Arabic` with `line-height: 1.75` for body copy.
  - Keep numerals consistent (`0-9` Western digits across the entire page) and wrap phone numbers / currency ratios (`+20 127 000 6499`, `$0/mo`) in `dir="ltr"` / `unicode-bidi: isolate` so RTL never reverses them.
