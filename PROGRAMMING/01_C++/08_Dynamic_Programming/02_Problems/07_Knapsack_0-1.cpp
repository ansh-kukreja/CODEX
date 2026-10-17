#include<iostream>
using namespace std;



// ============== Top-Down : Memoization ============= 
// Approach 1

class Solution {
  public:
    int n;
    
    int solve(int i, int W, vector<int> &val, vector<int> &wt, vector<vector<int>>& dp) {
        
        if (i >= n || W == 0) 
            return 0;
        
        if (dp[i][W] != -1)
            return dp[i][W];
            
        int take = 0;
        
        if (wt[i] <= W) {
            take = val[i] + solve(i+1, W-wt[i], val, wt, dp);
        }
        
        int skip = solve(i+1, W, val, wt, dp);
        
        return dp[i][W] = max(take, skip);
    }
  
    int knapsack(int W, vector<int> &val, vector<int> &wt) {
        n = val.size();
        
        vector<vector<int>> dp(n, vector<int> (W+1, -1));
        
        return solve(0, W, val, wt, dp);
    }
};


// =======================================
// Approach 2  (Easy to convert into Bottom Up)


class Solution {
  public:
    
    int solve(int n, int W, vector<int> &val, vector<int> &wt, vector<vector<int>>& dp) {
        
        if (n <= 0 || W == 0) 
            return 0;
        
        if (dp[n][W] != -1)
            return dp[n][W];
            
        int take = 0;
        
        if (wt[n-1] <= W) {
            take = val[n-1] + solve(n-1, W-wt[n-1], val, wt, dp);
        }
        
        int skip = solve(n-1, W, val, wt, dp);
        
        return dp[n][W] = max(take, skip);
    }
  
    int knapsack(int W, vector<int> &val, vector<int> &wt) {
        int n = val.size();
        
        vector<vector<int>> dp(n+1, vector<int> (W+1, -1));
        
        return solve(n, W, val, wt, dp);
    }
};





// ============== Bottoms Up : Tabulation ============= 


class Solution {
  public:
  
    int knapsack(int W, vector<int> &val, vector<int> &wt) {
        // code here
        int n = val.size();
        vector<vector<int>> dp(n+1, vector<int> (W+1, -1));
        
        for (int i=0; i < (n+1); i++) {
            dp[i][0] = 0;
        }
        
        for (int j=0; j < (W+1); j++) {
            dp[0][j] = 0;
        }
        
        
        for (int i=1; i < (n+1); i++) {
            
            for (int j=1; j < (W+1); j++) {
                
                int take = 0;
        
                if (wt[i-1] <= j) {
                    take = val[i-1] + dp[i-1][j - wt[i-1] ];
                }
                
                int skip = dp[i-1][j];
        
                dp[i][j] = max(take, skip);
            }
        }
        
        return dp[n][W];
    }
};





