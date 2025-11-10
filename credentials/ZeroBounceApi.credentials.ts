import {
	IAuthenticateGeneric,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class ZeroBounceApi implements ICredentialType {
	name = 'zeroBounceApi';
	displayName = 'ZeroBounce API';
	documentationUrl = 'https://www.zerobounce.net/docs/';
	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: {
				password: true,
			},
			default: '',
			required: true,
			description: 'Your ZeroBounce API key. Get it from your ZeroBounce dashboard.',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			qs: {
				api_key: '={{$credentials.apiKey}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://api.zerobounce.net/v2',
			url: '/getcredits',
		},
	};
}

