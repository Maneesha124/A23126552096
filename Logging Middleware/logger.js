const LOG_API="http://4.224.186.213/evaluation-service/logs";
const TOKEN=process.env.REACT_APP_ACCESS_TOKEN;

export async function logEvent(level, packageName, message) {
  try{
    await fetch(LOG_API, {
      method:"POST",
      headers:{
        "Content-Type":"application/json",
        Authorization:`Bearer ${TOKEN}`,
      },
      body:JSON.stringify({
        stack:"frontend",
        level:level,
        package:packageName,
        message:message,
      }),
    });
  } catch (error) {
  }
}