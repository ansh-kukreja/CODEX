#include<iostream>
using namespace std;


int n;

int solve(vector<int>& coins, int amount, vector<int>& dp) {
    if (amount == 0) return 0;

    if (amount < 0) return INT_MAX;

    if (dp[amount] != -1) return dp[amount];

    int mini = INT_MAX;

    for (int i=0; i<n; i++) {
        int ans = solve(coins, amount-coins[i], dp);

        if (ans != INT_MAX) {
            mini = min(mini, ans + 1);
        }
    }

    return dp[amount] = mini;
}

int coinChange(vector<int>& coins, int amount) {
    n = coins.size();

    vector<int> dp(amount+1, -1);


    int ans = solve(coins, amount, dp);

    if (ans == INT_MAX) return -1;
    return ans;
}



int main() {
    vector<int> coins = {1,2,5};
    int amount = 11;

    int ans = coinChange(coins, amount);

    cout<<"\n\nMin Coins Required: "<<ans<<endl;
}

