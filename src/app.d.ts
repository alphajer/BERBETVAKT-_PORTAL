/// <reference types="@sveltejs/kit" />

declare global {
	namespace App {
		interface Locals {
			user: {
				id: string;
				name: string;
				role: 'admin' | 'customer';
			} | null;
		}
	}
}

export {};