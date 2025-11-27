#version 330 core

in vec3 color;
in vec3 worldPosition;
in vec3 worldNormal; 
in vec4 fragPosLightSpace; 

out vec3 finalColor;

uniform vec3 lightPosition;
uniform vec3 lightIntensity;
uniform sampler2D shadowMap; //pass this to the shader as well 

void main()
{
	vec3 norm = normalize(worldNormal);
	vec3 lightDir = normalize(lightPosition - worldPosition);
	float s_r = length(lightPosition - worldPosition);

	vec3 s_E = lightIntensity / (s_r * s_r);

	float reflectance = 0.780f;

	float brdf = reflectance;

	float diff = brdf * max(dot(norm, lightDir), 0.0);

	vec3 result = s_E * diff * color;

	// tone mapping
	vec3 toneMapping = result / (1.0 + result);

	// gamma correction
	vec3 gamma = pow(toneMapping, vec3(1.0/2.2));

	finalColor = gamma;

	vec3 projCoords = fragPosLightSpace.xyz / fragPosLightSpace.w;
	projCoords = projCoords * 0.5 + 0.5; 

	vec2 uv;
	uv.x = projCoords.x;
	uv.y = projCoords.y; 

	float existingDepth = texture(shadowMap, uv).x;
	float depth = projCoords.z;

	if (!(uv.x > 1.0 || uv.x < 0.0 || uv.y > 1.0 || uv.y < 0.0 || existingDepth > 1.0)) {
		if (!(depth > 1.0)){
			float bias = 0.001;
			float shadow = (depth >= existingDepth + bias) ? 0.2 : 1.0;
			finalColor = finalColor * shadow; 
		}
	}
}
