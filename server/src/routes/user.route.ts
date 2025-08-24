import express, { Request, Response } from 'express';

const router = express.Router();
const users = [{
  name: 'Jorn',
  id: 0,
}, {
  name: 'Markus',
  id: 3,
}, {
  name: 'Andrew',
  id: 2,
}, {
  name: 'Ori',
  id: 4,
}, {
  name: 'Mike',
  id: 1,
}];

router.get('/', (req: Request, res: Response) => {
  // variable for page size, checks query param and converts to int, defaults to 10
  const pageSize = parseInt(req.query.size as string) || 10;
  // variable for page number, checks query param and converts to int, defaults to 1
  const pageNumber = parseInt(req.query.page as string) || 1;
  // variable for sort field, checks query param, defaults to undefined for no sorting
  const sortField = req.query.sort as string || undefined;

  // log the request and its parameters
  console.log(`Request: GET /api/users \nParameters: size=${pageSize}, page=${pageNumber}, sort=${sortField}`);

  // create a copy of the users array for manipulation
  let results = [...users];

  // logs for debugging
  console.log("SortField:", sortField);
  console.log("results length:", results.length);
  console.log("is sortfield in object", Object.keys(results[0]).includes(sortField));

  // check if sortField exists, if users array exists, and if sortField is a valid key in the user object
  if (sortField && results.length > 0 && Object.keys(results[0]).includes(sortField)) {
    console.log(`Sorting by field: ${sortField}`);
    results.sort((a, b) => {
      // dynamic sorting based on the sortField
      // returns -1 if a < b, 1 if a > b, and 0 if equal
      if (a[sortField as keyof typeof a] < b[sortField as keyof typeof b]) return -1;
      if (a[sortField as keyof typeof a] > b[sortField as keyof typeof b]) return 1;
      return 0;
    });
  }

  // log for debugging
  console.log('Sorted Results:', results);

  // declare variables for pagination
  const totalResults = results.length;                                          // total number of users
  const startIndex = (pageNumber - 1) * pageSize;                               // calculate starting index for specified page slicing the array
  const paginatedResults = results.slice(startIndex, startIndex + pageSize);    // slice the array to get the current page results

  // construct url for paging info (previous and next) 
  const url = req.protocol + '://' + req.get('host') + req.baseUrl; // construct base URL without query parameters

  // debugging log
  console.log("URL:", url);

  // create paging block with previous page, next page, and total results
  const paging: any = { totalResults };

  // add previous page link if not on the first page
  if (pageNumber > 1) {
    paging.previous = `${url}?page=${pageNumber-1}&size=${pageSize}${sortField ? `&sort=${sortField}` : ''}`;   // conditionally add sort parameter if it exists
  }
  
  // add next page link if there are more results to show
  if (pageNumber * pageSize < totalResults) {
    paging.next = `${url}?page=${pageNumber+1}&size=${pageSize}${sortField ? `&sort=${sortField}` : ''}`;       // conditionally add sort parameter if it exists
  }

  // send JSON response with paginated results and paging info
  res.json({ users: paginatedResults, paging });
});

export default router;