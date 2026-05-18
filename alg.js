//# Programming Questions with Scenarios

//Below is a list of programming questions, each accompanied by a real-world scenario to provide context for their application. These questions build on algorithmic and problem-solving concepts, introducing advanced challenges suitable for practical use cases.




//12. **Question:**  
    //Write a function `shortestPath(graph, start, end)` that takes an adjacency list representation of a weighted graph `graph`, a start node `start`, and an end node `end`, 
    // and returns the shortest path length between them using Dijkstra’s algorithm. If no path exists, return -1.

//**Scenario:**  
//You are building a navigation app for a delivery service. Write a function to compute the shortest delivery route between two locations, optimizing fuel usage and delivery time for drivers.



//13. **Question:**  
    //Write a function `generateCombinations(n, k)` that takes two integers `n` and `k` and returns all possible combinations of `k` numbers chosen from the range `[1, n]`.

//**Scenario:**  
//You are developing a lottery ticket generator. Write a function to generate all possible combinations of `k` numbers from a pool of `n` numbers, helping users create valid ticket entries.

function generateCombinations(n, k) {
    const result = [];       
    function backtrack(start, current) {  
        if (current.length === k) {
            result.push([...current]);   
            return;
        }

        for (let i = start; i <= n; i++) {
            current.push(i);            
            backtrack(i + 1, current);   
            current.pop();               
        }
    }

    backtrack(1, []);   
    return result;
}

//14. **Question:**  
    //Write a function `maxProfit(prices, k)` that takes an array of stock prices `prices` and an integer `k`,
    //  and returns the maximum profit possible from at most `k` buy-sell transactions.

//**Scenario:**  
//You are building a trading platform for stock market enthusiasts. 
// Write a function to calculate the maximum profit a user can achieve with a limited number of trades, helping them optimize their investment strategy.
function maxProfit(prices, k) {
    if (prices.length === 0) return 0;

    
    if (k >= Math.floor(prices.length / 2)) {
        let profit = 0;
        for (let i = 1; i < prices.length; i++) {
            if (prices[i] > prices[i - 1]) {
                profit += prices[i] - prices[i - 1];
            }
        }
        return profit;
    } 

    const buy = new Array(k + 1).fill(Infinity);
    const sell = new Array(k + 1).fill(0);

    for (let price of prices) {
        for (let j = 1; j <= k; j++) {
            
            buy[j] = Math.min(buy[j], price - sell[j - 1]);
            
            sell[j] = Math.max(sell[j], price - buy[j]);
        }
    }

    return sell[k];
}


//15. **Question:**  
    //Write a function `kthSmallest(matrix, k)` that takes a sorted `n x n` matrix `matrix` (where each row and column is sorted in ascending order) and an integer `k`, and returns the `k`th smallest element in the matrix.

//**Scenario:**  
//You are developing a ranking system for a sports analytics platform. Write a function to find the `k`th smallest score in a sorted matrix of player performance metrics, enabling accurate ranking of athletes.



//16. **Question:**  
    //Write a function `lruCache(capacity)` that implements a Least Recently Used (LRU) cache with a given `capacity`. The cache should support two operations: 
    // `get(key)` to retrieve the value associated with a key (returning -1 if the key does not exist) and `put(key, value)` to insert or update a key-value pair, evicting the least recently used item if the cache is full.

//**Scenario:**  
//You are building a web browser with limited memory. Write a function to implement an LRU cache for storing recently visited web pages, ensuring efficient memory usage and quick access to frequently visited sites.



//17. **Question:**  
    //Write a function `minWindowSubstring(s, t)` that takes two strings `s` and `t` and returns the minimum window substring of `s` that contains all characters of `t` (including duplicates). 
    // If no such substring exists, return an empty string.

//**Scenario:**  
//You are developing a text search tool for a document management system. Write a function to find the shortest section of a document that contains all specified keywords, helping users quickly locate relevant content.


18. 
    //Write a function `topKFrequent(nums, k)` that takes an array of numbers `nums` and an integer `k`, and returns the `k` most frequent elements in the array in any order.

//**Scenario:**  
//You are creating a recommendation system for an e-commerce platform. Write a function to identify the `k` most frequently purchased products, enabling personalized product recommendations for users.


19.   
    //Write a function `isValidSudoku(board)` that takes a 9x9 Sudoku board (represented as a 2D array of characters, where empty cells are denoted by '.') and returns `true` if the board is a valid partial Sudoku (i.e., no duplicate numbers in any row, column, or 3x3 subgrid), and `false` otherwise.

//**Scenario:**  
//You are developing a Sudoku game app. Write a function to validate the current state of a player's Sudoku board, ensuring it adheres to game rules before allowing further moves.



20. 
    //Write a function `reconstructQueue(people)` that takes an array of people, where each person is represented as an array `[h, k]` (height `h` and the number of people `k` in front who are taller or the same height), and returns the reconstructed queue as an array of `[h, k]` pairs.

//**Scenario:**  
//You are building an event management system for seating arrangements. Write a function to reconstruct the order of attendees in a queue based on their heights and the number of taller or equal-height people in front, ensuring accurate seating assignments.


//These questions and scenarios introduce advanced algorithmic challenges, such as sliding window techniques, priority queues, and constraint-based reconstructions, while remaining grounded in practical, real-world applications. Let me know if you'd like sample solutions or further details for any of these!