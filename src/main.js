import './styles/main.scss';
import data from './data.json';

/**
 * @readonly
 * @enum {string}
 */
const COURSE_TYPE = {
	marketing: {
		pretty: 'Marketing',
		color: 'orange',
	},
	management: {
		pretty: 'Management',
		color: 'blue',
	},
	hr: {
		pretty: 'HR & Recruiting',
		color: 'green',
	},
	design: {
		pretty: 'Design',
		color: 'purple',
	},
	development: {
		pretty: 'Development',
		color: 'red',
	},
};

/**
 * @typedef {Object} Card
 * @property {string} title
 * @property {keyof typeof COURSE_TYPE} type
 * @property {number} price
 * @property {string} author
 * @property {string} photo
 */
/**
 * @typedef {Object} State
 * @property {Card[]} cards
 * @property {typeof COURSE_TYPE[number] | ''} filterType
 * @property {string} searchQuery
 * @property {number} visible
 */

/**
 * @type {State}
 */
const state = {
	cards: data.cards,
	filterType: '',
	searchQuery: '',
	visible: 9,
};

/**
 *
 * @param {Card} card
 * @returns {string}
 */
const createCardHtml = (card) => {
	const type = COURSE_TYPE[card.type];

	return `
				<div class="card">
					<div class="card__hero"></div>
					<div class="card__content">
						<div class="card__content--tag" style="background-color: ${type.color}">${type.pretty}</div>
						<p class="card__content--title">${card.title}</p>
						<div class="card__footer">
							<p class="card__footer--price">$${card.price}</p>
							<p class="card__footer--author">|</p>
							<p class="card__footer--author">by ${card.author}</p>
						</div>
					</div>
				</div>
		`;
};
/**
 * @param {string} name
 * @param {string} value
 * @param {number} count
 * @param {boolean} isActive
 * @returns {string}
 */
const createFilterButtonHtml = (name, value, count, isActive) => {
	return `
			<button class="filter ${isActive ? 'active' : ''}" data-value="${value}">
				<span class="filter__name">${name}</span>
				<span class="filter__count">${count}</span>
			</button>
	`;
};
const cardsContainer = document.getElementById('cards');
const filtersContainer = document.getElementById('filters');
const searchInput = document.getElementById('search');
const moreBtn = document.getElementById('more');

const render = () => {
	if (!cardsContainer) return;

	const filteredCards = state.cards.filter((card) => {
		const type = state.filterType === '' || card.type === state.filterType;
		const search = card.title.toLowerCase().includes(state.searchQuery.toLowerCase());
		return type && search;
	});

	cardsContainer.innerHTML = filteredCards
		.slice(0, state.visible)
		.map((card) => createCardHtml(card))
		.join('');

	if (filteredCards.length > state.visible) {
		moreBtn.style.display = 'block';
	} else {
		moreBtn.style.display = 'none';
	}

	const allCount = state.cards.length;

	let filtersHtml = createFilterButtonHtml('All', '', allCount, state.filterType === '');

	filtersHtml += Object.entries(COURSE_TYPE)
		.map(([key, courseType]) => {
			const count = state.cards.filter((card) => card.type === key).length;
			const isActive = state.filterType === key;

			return createFilterButtonHtml(
				courseType.pretty,
				key,
				count,
				isActive
			);
		})
		.join('');

	filtersContainer.innerHTML = filtersHtml;
};

render();
moreBtn.addEventListener('click', () => {
	state.visible += 9;
	render();
});

searchInput.addEventListener('input', (event) => {
	state.searchQuery = event.target.value;
	state.visible = 9;
	render();
});

filtersContainer.addEventListener('click', (event) => {
	const filterBtn = event.target.closest('.filter');
	if (!filterBtn) return;

	const selectedType = filterBtn.dataset.value;

	state.filterType = selectedType;
	state.visible = 9;
	render();
});
