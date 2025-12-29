#include<iostream>
#include<vector>
#include<functional>
#include<queue>
#include<unordered_map>
using namespace std;

struct Task{
    int id;
    int priority;
    int retry_count = 0;
    int max_retries = 0;
    vector<int> dependencies;
    function<void()> job;
};

struct TaskComparator {
    bool operator()(const Task& t1, const Task& t2) {
        return t1.priority < t2.priority; 
    }
};
