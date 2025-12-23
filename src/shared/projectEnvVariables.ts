type ProjectEnvVariablesType = Pick<ImportMetaEnv,
| "VITE_GENERATE_SOURCEMAP"
| "VITE_ENVIRONMENT_NAME"
| "VITE_APPLICATION_NAME"
| "VITE_APPLICATION_VERSION">;

const projectEnvVariables : ProjectEnvVariablesType = {
    VITE_GENERATE_SOURCEMAP: "${VITE_GENERATE_SOURCEMAP}",
    VITE_ENVIRONMENT_NAME: "${VITE_ENVIRONMENT_NAME}",
    VITE_APPLICATION_NAME: "${VITE_APPLICATION_NAME}",
    VITE_APPLICATION_VERSION: "${VITE_APPLICATION_VERSION}",
}

export const getProjectEnvVariables = (): {
    envVariables: ProjectEnvVariablesType
} => {
    return  {
        envVariables: {
            VITE_GENERATE_SOURCEMAP: !projectEnvVariables.VITE_GENERATE_SOURCEMAP.includes("VITE_") 
            ? projectEnvVariables.VITE_GENERATE_SOURCEMAP
            : import.meta.env.VITE_ENVIRONMENT_NAME,
            VITE_ENVIRONMENT_NAME: !projectEnvVariables.VITE_ENVIRONMENT_NAME.includes("VITE_") 
            ? projectEnvVariables.VITE_ENVIRONMENT_NAME
            : import.meta.env.VITE_ENVIRONMENT_NAME,
            VITE_APPLICATION_NAME: !projectEnvVariables.VITE_APPLICATION_NAME.includes("VITE_") 
            ? projectEnvVariables.VITE_APPLICATION_NAME
            : import.meta.env.VITE_APPLICATION_NAME,
            VITE_APPLICATION_VERSION: !projectEnvVariables.VITE_APPLICATION_VERSION.includes("VITE_") 
            ? projectEnvVariables.VITE_APPLICATION_VERSION
            : import.meta.env.VITE_APPLICATION_VERSION,
        }
    }
}