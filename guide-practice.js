for (const section of document.querySelectorAll('.practice')) {
  const cards = [...section.querySelectorAll('.practice-card')];
  const nav = section.querySelector('.practice-nav');
  const selectors = cards.map((card, index) => {
    const selector = document.createElement('button');
    selector.type = 'button';
    selector.textContent = card.dataset.course;
    selector.setAttribute('aria-controls', card.id);
    selector.addEventListener('click', () => selectCourse(index));
    nav.append(selector);

    const feedback = card.querySelector('.practice-feedback');
    const answer = card.querySelector('.practice-answer');
    for (const label of card.querySelectorAll('.practice-choices li > span')) {
      const choice = document.createElement('button');
      choice.type = 'button';
      choice.className = 'practice-choice';
      choice.textContent = label.textContent;
      choice.addEventListener('click', () => {
        const correct = choice.textContent === card.dataset.answer;
        for (const other of card.querySelectorAll('.practice-choice')) delete other.dataset.state;
        choice.dataset.state = correct ? 'correct' : 'retry';
        answer.open = correct;
        feedback.textContent = correct
          ? 'せいかい！'
          : '「' + choice.textContent + '」かな？ ' + card.dataset.hint + ' もういちど えらぼう。';
      });
      label.replaceWith(choice);
    }
    return selector;
  });
  function selectCourse(index) {
    cards.forEach((card, i) => {
      card.hidden = i !== index;
      selectors[i].setAttribute('aria-pressed', String(i === index));
    });
  }
  selectCourse(0);
  nav.hidden = false;
}
