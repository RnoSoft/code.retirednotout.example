
export function validateSlug(slug: string): string {

	slug = slug.trim();
	let l: number = slug.length;
	if (l == 0) {
		return "The slug cannot be set to spaces.";
	}

	if (slug[0] != '/') {
		return "The slug must start with a forward slash ('/').";
	}

	let cp : string = '/';
	for (let i = 1; i < slug.length; i++) {

		const cc : string | undefined = slug[i];
		if (typeof(cc) == "string") {
			
			if (cc >= 'a' && cc <= 'z') {
				cp = cc;
				continue;
			}
			
			if (cc >= '0' && cc <= '9') {
				cp = cc;
				continue;
			}

            if (cc == '-')
            {
                if (cp == '-')
                {
 					return "The slug cannot contain adjacent hyphens.";
                }
                if (cp == '/')
                {
 					return "The slug cannot have a hyphen immediately after a forward slash.";
                }
                cp = cc;
                continue;
            }

            if (cc == '/')
            {
                if (cp == '-')
                {
 					return "The slug cannot have a forward slash immediately after a hyphen.";
                }
                if (cp == '/')
                {
 					return "The slug cannot contain adjacent forward slashes.";
                }
                cp = cc;
                continue;
            }
		}

		return "The slug can only contain lowercase letters, numbers, hyphens and forward slashes.";
	}

    if (cp == '-')
    {
		return "The slug cannot end with a hyphen.";
    }

	return "";
}

// ---------------------------------------------------------------------------------------------------------------
