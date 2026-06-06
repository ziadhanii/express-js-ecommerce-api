const escapeRegex = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const MAX_SEARCH_LENGTH = 100;

export class QueryBuilder {
  constructor(query, queryString) {
    this.query = query;
    this.queryString = queryString;
    this.filterQuery = {};
  }

  search(fields = ['name']) {
    const {search} = this.queryString;

    if (search && typeof search === 'string') {

      const safe = escapeRegex(search.slice(0, MAX_SEARCH_LENGTH));

      const regex = {$regex: safe, $options: 'i'};

      this.filterQuery = {
        $or: fields.map((field) => ({[field]: regex})),
      };

      this.query = this.query.find(this.filterQuery);
    }

    return this;
  }

  sort() {
    const {sort, order} = this.queryString;

    if (sort) {
      const [sortField, inlineOrder] = sort.split(',');
      const sortOrder = (inlineOrder || order || 'asc') === 'desc' ? -1 : 1;
      this.query = this.query.sort({[sortField.trim()]: sortOrder});
    } else {
      this.query = this.query.sort({createdAt: -1});
    }

    return this;
  }

  paginate() {
    const rawPage = parseInt(this.queryString.page) || 1;


    const page = Math.max(1, rawPage);

    const pageSize = Math.min(
      100,
      parseInt(this.queryString.size || this.queryString.limit) || 10
    );

    this.page = page;
    this.pageSize = pageSize;
    this.query = this.query.skip((page - 1) * pageSize).limit(pageSize);
    return this;
  }
}