const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.nav-links');
menuBtn.addEventListener('click', () => navLinks.classList.toggle('open'));

const tabs = document.querySelectorAll('.tab');
const contents = document.querySelectorAll('.tab-content');
tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(item => item.classList.remove('active'));
    contents.forEach(item => item.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(tab.dataset.tab).classList.add('active');
  });
});

const roleResult = document.getElementById('roleResult');
const roleTexts = {
  teacher: 'Преподаватель может оценить структуру сайта, полноту представленных материалов и готовность студента к профессиональной самопрезентации в цифровой среде.',
  student: 'Студент может использовать сайт как портфолио: размещать учебные работы, презентации, ссылки на тренажёры и результаты профессионального саморазвития.',
  parent: 'Родитель может увидеть профессиональные интересы будущего педагога, его подход к детям и готовность использовать современные образовательные ресурсы.'
};

document.querySelectorAll('[data-role]').forEach(button => {
  button.addEventListener('click', () => {
    roleResult.textContent = roleTexts[button.dataset.role];
  });
});
