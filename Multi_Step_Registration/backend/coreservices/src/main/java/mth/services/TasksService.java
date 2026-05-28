package mth.services;

import java.util.HashMap;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import mth.models.Tasks;
import mth.repository.TasksRepository;

@Service

public class TasksService {

    @Autowired
    TasksRepository TR;

    public Object addTask(Tasks T)
    {
        Map<String,Object> response = new HashMap<>();

        try{
            if(T.getTask() == null || T.getTask().trim().isEmpty() ||
               T.getDesc() == null || T.getDesc().trim().isEmpty())
            {
                response.put("code", 400);
                response.put("message","Task and Description are required");
                return response;
            }

            TR.save(T);

            response.put("code", 200);
            response.put("message","Task Added Successfully");

        }
        catch(Exception e){

            response.put("code", 500);
            response.put("message",e.getMessage());
        }

        return response;
    }

    public Object listTasks()
    {
        return TR.findAll();
    }

    public Object deleteTask(Long id)
    {
        Map<String,Object> response = new HashMap<>();

        try{
            if(!TR.existsById(id))
            {
                response.put("code", 404);
                response.put("message","Task Not Found");
                return response;
            }

            TR.deleteById(id);

            response.put("code", 200);
            response.put("message","Task Deleted Successfully");

        }
        catch(Exception e){

            response.put("code", 500);
            response.put("message",e.getMessage());
        }

        return response;
    }

    public Object assignTask(Map<String,Object> data)
    {
        Map<String,Object> response = new HashMap<>();

        response.put("message","Task Assigned Successfully");

        return response;
    }
}
