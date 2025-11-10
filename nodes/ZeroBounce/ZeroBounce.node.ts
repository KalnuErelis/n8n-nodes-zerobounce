import {
	IExecuteFunctions,
	INodeExecutionData,
	INodeType,
	INodeTypeDescription,
	IDataObject,
	NodeOperationError,
} from 'n8n-workflow';

export class ZeroBounce implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'ZeroBounce',
		name: 'zeroBounce',
		icon: 'file:zerobounce.svg',
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"]}}',
		description: 'Interact with ZeroBounce email validation API',
		defaults: {
			name: 'ZeroBounce',
		},
		inputs: ['main'],
		outputs: ['main'],
		credentials: [
			{
				name: 'zeroBounceApi',
				required: true,
			},
		],
		properties: [
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				options: [
					{
						name: 'Validate Email',
						value: 'validate',
						description: 'Validate a single email address',
						action: 'Validate an email address',
					},
					{
						name: 'Get Credits',
						value: 'getCredits',
						description: 'Get remaining API credits',
						action: 'Get remaining API credits',
					},
					{
						name: 'Get API Usage',
						value: 'getApiUsage',
						description: 'Get API usage statistics',
						action: 'Get API usage statistics',
					},
					{
						name: 'Activity Data',
						value: 'activityData',
						description: 'Get activity data for an email',
						action: 'Get activity data for an email',
					},
					{
						name: 'Batch Validate',
						value: 'batchValidate',
						description: 'Submit a batch of emails for validation',
						action: 'Submit a batch of emails for validation',
					},
					{
						name: 'Check Batch Status',
						value: 'checkBatch',
						description: 'Check the status of a batch validation',
						action: 'Check the status of a batch validation',
					},
					{
						name: 'Get Batch Result',
						value: 'getBatch',
						description: 'Get the results of a batch validation',
						action: 'Get the results of a batch validation',
					},
					{
						name: 'Delete Batch',
						value: 'deleteBatch',
						description: 'Delete a batch file',
						action: 'Delete a batch file',
					},
				],
				default: 'validate',
			},
			// Validate Email fields
			{
				displayName: 'Email',
				name: 'email',
				type: 'string',
				default: '',
				required: true,
				displayOptions: {
					show: {
						operation: ['validate', 'activityData'],
					},
				},
				description: 'The email address to validate or get activity data for',
			},
			{
				displayName: 'IP Address',
				name: 'ipAddress',
				type: 'string',
				default: '',
				displayOptions: {
					show: {
						operation: ['validate'],
					},
				},
				description: 'The IP address the email signed up from (optional)',
			},
			// Get API Usage fields
			{
				displayName: 'Start Date',
				name: 'startDate',
				type: 'dateTime',
				default: '',
				displayOptions: {
					show: {
						operation: ['getApiUsage'],
					},
				},
				description: 'Start date for API usage (YYYY-MM-DD format)',
			},
			{
				displayName: 'End Date',
				name: 'endDate',
				type: 'dateTime',
				default: '',
				displayOptions: {
					show: {
						operation: ['getApiUsage'],
					},
				},
				description: 'End date for API usage (YYYY-MM-DD format)',
			},
			// Batch operations fields
			{
				displayName: 'Emails',
				name: 'emails',
				type: 'json',
				default: '[]',
				required: true,
				displayOptions: {
					show: {
						operation: ['batchValidate'],
					},
				},
				description: 'Array of email addresses to validate. Format: [{"email": "test@example.com"}, {"email": "test2@example.com"}]',
			},
			{
				displayName: 'Batch ID',
				name: 'batchId',
				type: 'string',
				default: '',
				required: true,
				displayOptions: {
					show: {
						operation: ['checkBatch', 'getBatch', 'deleteBatch'],
					},
				},
				description: 'The batch file ID',
			},
		],
	};

	async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
		const items = this.getInputData();
		const returnData: INodeExecutionData[] = [];
		const operation = this.getNodeParameter('operation', 0) as string;
		const credentials = await this.getCredentials('zeroBounceApi');

		const baseUrl = 'https://api.zerobounce.net/v2';

		for (let i = 0; i < items.length; i++) {
			try {
				let responseData: IDataObject = {};

				if (operation === 'validate') {
					const email = this.getNodeParameter('email', i) as string;
					const ipAddress = this.getNodeParameter('ipAddress', i, '') as string;

					const qs: IDataObject = {
						api_key: credentials.apiKey,
						email,
					};

					if (ipAddress) {
						qs.ip_address = ipAddress;
					}

					responseData = await this.helpers.request({
						method: 'GET',
						url: `${baseUrl}/validate`,
						qs,
						json: true,
					});
				} else if (operation === 'getCredits') {
					responseData = await this.helpers.request({
						method: 'GET',
						url: `${baseUrl}/getcredits`,
						qs: {
							api_key: credentials.apiKey,
						},
						json: true,
					});
				} else if (operation === 'getApiUsage') {
					const startDate = this.getNodeParameter('startDate', i, '') as string;
					const endDate = this.getNodeParameter('endDate', i, '') as string;

					const qs: IDataObject = {
						api_key: credentials.apiKey,
					};

					if (startDate) {
						qs.start_date = startDate.split('T')[0];
					}
					if (endDate) {
						qs.end_date = endDate.split('T')[0];
					}

					responseData = await this.helpers.request({
						method: 'GET',
						url: `${baseUrl}/getapiusage`,
						qs,
						json: true,
					});
				} else if (operation === 'activityData') {
					const email = this.getNodeParameter('email', i) as string;

					responseData = await this.helpers.request({
						method: 'GET',
						url: `${baseUrl}/activity`,
						qs: {
							api_key: credentials.apiKey,
							email,
						},
						json: true,
					});
				} else if (operation === 'batchValidate') {
					const emailsJson = this.getNodeParameter('emails', i) as string;
					let emails: IDataObject[];

					try {
						emails = JSON.parse(emailsJson);
					} catch (error) {
						throw new NodeOperationError(
							this.getNode(),
							`Invalid JSON format for emails: ${error.message}`,
							{ itemIndex: i },
						);
					}

					responseData = await this.helpers.request({
						method: 'POST',
						url: `${baseUrl}/validatebatch`,
						qs: {
							api_key: credentials.apiKey,
						},
						body: {
							email_batch: emails,
						},
						json: true,
					});
				} else if (operation === 'checkBatch') {
					const batchId = this.getNodeParameter('batchId', i) as string;

					responseData = await this.helpers.request({
						method: 'GET',
						url: `${baseUrl}/validatebatch`,
						qs: {
							api_key: credentials.apiKey,
							file_id: batchId,
						},
						json: true,
					});
				} else if (operation === 'getBatch') {
					const batchId = this.getNodeParameter('batchId', i) as string;

					responseData = await this.helpers.request({
						method: 'GET',
						url: `${baseUrl}/getfile`,
						qs: {
							api_key: credentials.apiKey,
							file_id: batchId,
						},
						json: true,
					});
				} else if (operation === 'deleteBatch') {
					const batchId = this.getNodeParameter('batchId', i) as string;

					responseData = await this.helpers.request({
						method: 'GET',
						url: `${baseUrl}/deletefile`,
						qs: {
							api_key: credentials.apiKey,
							file_id: batchId,
						},
						json: true,
					});
				}

				const executionData = this.helpers.constructExecutionMetaData(
					this.helpers.returnJsonArray(responseData),
					{ itemData: { item: i } },
				);

				returnData.push(...executionData);
			} catch (error) {
				if (this.continueOnFail()) {
					returnData.push({
						json: {
							error: error.message,
						},
						pairedItem: {
							item: i,
						},
					});
					continue;
				}
				throw error;
			}
		}

		return [returnData];
	}
}

