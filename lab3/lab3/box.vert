#version 330 core

// Input
layout(location = 0) in vec3 vertexPosition;
layout(location = 1) in vec3 vertexColor;
layout(location = 2) in vec3 vertexNormal;

// Output data, to be interpolated for each fragment
out vec3 color;
out vec3 worldPosition;
out vec3 worldNormal;
out vec3 Normal;
out vec4 fragPosLightSpace; //pass to the fragment shader 

uniform mat4 MVP;
uniform mat4 lightSpaceMatrix; //pass this in main program

void main() {
    // Transform vertex
    gl_Position =  MVP * vec4(vertexPosition, 1);
    //gl_Position =  lightSpaceMatrix * vec4(vertexPosition, 1);
    
    // Pass vertex color to the fragment shader
    color = vertexColor;

    // World-space geometry 
    worldPosition = vertexPosition;
    worldNormal = vertexNormal;

    //compute position in light space 
    fragPosLightSpace = lightSpaceMatrix * vec4(vertexPosition, 1);
}
