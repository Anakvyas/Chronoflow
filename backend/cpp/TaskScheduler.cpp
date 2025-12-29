#include<iostream>
#include<vector>
#include<functional>
#include<queue>
#include<unordered_map>
#include"Task.cpp"
using namespace std;


class TaskScheduler {
    unordered_map<int,vector<int>>graph;
    unordered_map<int,int>indegree;
    unordered_map<int,Task>taskMap;
    priority_queue<Task, vector<Task>, TaskComparator>Schedular;
    public:
        vector<Task>Schedular;
        void addTask(Task & task){
            taskMap[task.id] = task;
            indegree[task.id]  = task.dependencies.size();
            for(auto & dep: task.dependencies){
                graph[dep].push_back(task.id);
            } 

            if(indegree[task.id]==0){
                Schedular.push(taskMap[task.id]);
            }
        }

        void onCompleteTask(int taskId){
            for(auto & task: graph[taskId]){
                indegree[task]--;
                if(indegree[task]==0){
                    Schedular.push(taskMap[taskId]);
                }
            }
        }

        bool isready(){
            return !Schedular.empty();
        }

        Task getNextTask(){
            Task getNextTask = Schedular.top();
            Schedular.pop();
            return getNextTask;
        }
};