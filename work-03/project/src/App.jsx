import React from 'react';
const asset = name => import.meta.env.BASE_URL + name;

export default function App(){return <>
<header><a className="brand" href="#top"><img src={asset('icon.svg')} width="32" height="32" alt="Логотип"/> GameGuide</a><nav aria-label="Основное меню"><ul><li><a href="#top">Главная</a></li><li><a href="#genres">Жанры</a></li><li><a href="#contacts">Контакты</a></li></ul></nav></header><main className="layout"><div className="primary"><section className="hero"><span className="badge">Подбор игр</span>{/* Заголовки, текстовое форматирование и якоря */}
<h1 id="top">GameGuide — рекомендации компьютерных игр</h1>
<p><a href="#top">Начало страницы</a> · <a href="#contacts">Контакты</a></p>
<h2>О нашем сайте</h2>
<p><b>GameGuide</b> помогает найти компьютерные игры.<br/>Цель — подобрать <strong>интересную игру</strong>.</p>
<p>Выберите <i>любимый жанр</i>, укажите <em>платформу</em> и получите <u>персональные рекомендации</u>.</p>
<p>Пример системных характеристик: 2<sup>3</sup> = 8 ГБ, H<sub>2</sub>O — пример индекса.</p>
<p><abbr title="Role-Playing Game">RPG</abbr> — ролевая компьютерная игра.</p>
<blockquote>Лучшие игры — те, которые соответствуют вашим интересам.</blockquote>
<cite>GameGuide — руководство пользователя</cite>
<pre>{'Жанр:       RPG\nПлатформа:  ПК\nРежим:      Одиночный'}</pre>
<p>Каталог игр доступен на <a href="https://store.steampowered.com/">Steam</a>.</p></section><section>{/* Упорядоченный список, вложенный список и определения */}
<h2 id="genres">Популярные игровые жанры</h2>
<ol type="A" start={3}><li>RPG<ul><li>Skyrim</li><li>Hades</li></ul></li><li>Головоломки<ul><li>Portal 2</li><li>The Talos Principle</li></ul></li><li>Стратегии</li><li>Симуляторы</li></ol>
<h3>Словарь игровых терминов</h3>
<dl><dt>RPG</dt><dd>Ролевая игра.</dd><dd>Игра с развитием персонажа.</dd><dt>FPS</dt><dd>Шутер от первого лица.</dd><dd>Игра с видом от лица героя.</dd><dt>Multiplayer</dt><dd>Многопользовательский режим.</dd><dt>Open World</dt><dd>Открытый мир.</dd><dt>Quest</dt><dd>Задание в игровом мире.</dd></dl></section><section><h2>Рекомендации</h2><div className="content-row"><article><h3>Skyrim</h3><img className="float-left" src={asset('cover0.svg')} alt="Стилизованная обложка Skyrim"/><p>Ролевые приключения в открытом мире. Исследуйте локации, выполняйте задания и развивайте персонажа.</p></article><article><h3>Portal 2</h3><img className="float-right" src={asset('cover1.svg')} alt="Стилизованная обложка Portal 2"/><p>Логические задачи и необычные механики. Используйте порталы, чтобы пройти испытания.</p></article></div>{/* Изображение-ссылка и карта с тремя областями */}
<h3>Каталог игр</h3><a href="https://store.steampowered.com/"><img src={asset('cover0.svg')} alt="Каталог игр Skyrim" width="240" height="138"/></a>
<h3>Интерактивная навигация</h3>
<img src={asset('map.svg')} alt="Карта навигации" width="280" height="100" useMap="#game-map"/>
<map name="game-map"><area shape="circle" coords="48,50,42" href="#top" alt="Главная"/><area shape="rect" coords="100,12,180,88" href="#genres" alt="Жанры"/><area shape="poly" coords="232,5,277,35,261,88,203,88,188,35" href="#contacts" alt="Контакты"/></map></section></div><aside><h2>Совет игроку</h2><p>Выберите жанр и платформу, чтобы быстрее найти подходящую игру.</p><a href="#genres">Посмотреть жанры</a></aside></main><footer><address>{/* Контакты и возврат к заголовку */}
<h2 id="contacts">Контакты</h2><p>Телефон: <a href="tel:+12025550101">+1 202 555 0101</a></p><p>Почта: <a href="mailto:gameguide@example.com">gameguide@example.com</a></p><a href="#top">Вернуться наверх</a></address><p>Разработчик — учебный проект GameGuide.</p></footer><a className="back-top" href="#top">↑ Наверх</a>
</>}
